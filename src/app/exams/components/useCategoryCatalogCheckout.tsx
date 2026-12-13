"use client";

import React, { useCallback, useEffect, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type {
  CatalogSeriesProduct,
  ExamCategorySlug,
} from "@/lib/testSeriesCatalog";
import CheckoutModals, { type CheckoutFlowState } from "./CheckoutModals";
import ProductDetailsModal from "./ProductDetailsModal";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface UseCategoryCatalogCheckoutOptions {
  categorySlug: Exclude<ExamCategorySlug, "all">;
  routePath: string;
  accentColor: string;
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

export function useCategoryCatalogCheckout({
  categorySlug,
  routePath,
  accentColor,
  initialProducts,
  initialError = null,
}: UseCategoryCatalogCheckoutOptions) {
  const router = useRouter();
  const [products, setProducts] =
    useState<CatalogSeriesProduct[]>(initialProducts);
  const [catalogError, setCatalogError] = useState<string | null>(initialError);
  const [ownedSeriesIds, setOwnedSeriesIds] = useState<number[]>([]);
  const [hasAllAccess, setHasAllAccess] = useState<boolean>(false);
  const [detailProduct, setDetailProduct] =
    useState<CatalogSeriesProduct | null>(null);
  const [checkoutState, setCheckoutState] = useState<CheckoutFlowState>({
    stage: "idle",
  });
  const [userSession, setUserSession] = useState<{
    userId: string;
    email: string;
    name: string;
    accessToken: string;
  } | null>(null);

  const loadStudentPurchases = useCallback(async (accessToken: string) => {
    try {
      const res = await fetch("/api/student/purchases", {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json.success) {
        setOwnedSeriesIds(json.ownedSeriesIds || []);
        setHasAllAccess(Boolean(json.hasAllAccess));
      }
    } catch {
      // Non-blocking ownership sync
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/test-series", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (res.ok && json.success && Array.isArray(json.products)) {
          const filtered = json.products.filter(
            (p: CatalogSeriesProduct) => p.categorySlug === categorySlug
          );
          setProducts(filtered);
          setCatalogError(null);
        }
      } catch (err: unknown) {
        if (active && initialProducts.length === 0) {
          setCatalogError(
            err instanceof Error ? err.message : "Could not refresh catalog."
          );
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [categorySlug, initialProducts.length]);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const syncSession = async () => {
      const { data } = await supabase.auth.getSession();
      const s = data?.session;
      if (s?.user && s.access_token) {
        setUserSession({
          userId: s.user.id,
          email: s.user.email || "",
          name:
            s.user.user_metadata?.full_name ||
            s.user.user_metadata?.first_name ||
            "Student",
          accessToken: s.access_token,
        });
        loadStudentPurchases(s.access_token);
      } else {
        setUserSession(null);
        setOwnedSeriesIds([]);
        setHasAllAccess(false);
      }
    };

    syncSession();
    const { data: sub } = supabase.auth.onAuthStateChange(
      (_evt: unknown, session: any) => {
        if (session?.user && session?.access_token) {
          setUserSession({
            userId: session.user.id,
            email: session.user.email || "",
            name:
              session.user.user_metadata?.full_name ||
              session.user.user_metadata?.first_name ||
              "Student",
            accessToken: session.access_token,
          });
          loadStudentPurchases(session.access_token);
        } else {
          setUserSession(null);
          setOwnedSeriesIds([]);
          setHasAllAccess(false);
        }
      }
    );

    return () => sub?.subscription?.unsubscribe();
  }, [loadStudentPurchases]);

  const isOwned = useCallback(
    (productId: number) => hasAllAccess || ownedSeriesIds.includes(productId),
    [hasAllAccess, ownedSeriesIds]
  );

  useEffect(() => {
    if (typeof window === "undefined" || products.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get("buy");
    const seriesParam = params.get("series");

    if (seriesParam) {
      const target = products.find((p) => String(p.id) === seriesParam);
      if (target) setDetailProduct(target);
    }

    if (buyParam && userSession) {
      const target = products.find((p) => String(p.id) === buyParam);
      if (target) {
        setCheckoutState(
          isOwned(target.id)
            ? { stage: "already_purchased", product: target }
            : {
                stage: "summary",
                product: target,
                userEmail: userSession.email,
              }
        );
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("buy");
        window.history.replaceState({}, "", nextUrl.toString());
      }
    }
  }, [products, userSession, isOwned]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleBuyNow = useCallback(
    async (product: CatalogSeriesProduct | null) => {
      if (!product) return;
      if (
        !Number.isFinite(product.sellingPrice) ||
        product.sellingPrice <= 0
      ) {
        setCheckoutState({
          stage: "error",
          product,
          code: "UNAVAILABLE_PRICE",
          message:
            "This package does not currently have a valid selling price configured.",
        });
        return;
      }

      const supabase = getSupabaseClient();
      if (!supabase) {
        setCheckoutState({
          stage: "error",
          product,
          code: "AUTH_UNAVAILABLE",
          message:
            "Authentication service is unavailable. Please refresh the page.",
        });
        return;
      }

      const { data: sessionRes } = await supabase.auth.getSession();
      const session = sessionRes?.session;

      if (!session?.user || !session?.access_token) {
        router.push(
          `/login?redirect=${encodeURIComponent(`${routePath}?buy=${product.id}`)}`
        );
        return;
      }

      if (isOwned(product.id)) {
        setCheckoutState({ stage: "already_purchased", product });
        return;
      }

      setCheckoutState({
        stage: "summary",
        product,
        userEmail: session.user.email || userSession?.email || "",
      });
    },
    [isOwned, routePath, router, userSession?.email]
  );

  const executeRazorpayCheckout = useCallback(
    async (product: CatalogSeriesProduct) => {
      const supabase = getSupabaseClient();
      if (!supabase) return;

      const { data: sessionRes } = await supabase.auth.getSession();
      const session = sessionRes?.session;
      if (!session?.user || !session?.access_token) {
        router.push(
          `/login?redirect=${encodeURIComponent(`${routePath}?buy=${product.id}`)}`
        );
        return;
      }

      setCheckoutState({ stage: "creating_order", product });

      try {
        const orderRes = await fetch("/api/razorpay/create-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({ seriesId: product.id, currency: "INR" }),
        });

        const orderJson = await orderRes.json();

        if (orderRes.status === 401) {
          router.push(
            `/login?redirect=${encodeURIComponent(`${routePath}?buy=${product.id}`)}`
          );
          return;
        }

        if (
          orderRes.status === 409 ||
          orderJson?.code === "ALREADY_PURCHASED"
        ) {
          await loadStudentPurchases(session.access_token);
          setCheckoutState({ stage: "already_purchased", product });
          return;
        }

        const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
        const shouldUseSandbox =
          (!orderRes.ok && orderJson?.code === "GATEWAY_UNCONFIGURED") ||
          orderJson?.sandboxAvailable ||
          !razorpayKey;

        if (shouldUseSandbox) {
          setCheckoutState({ stage: "verifying", product });
          const demoRes = await fetch("/api/checkout/complete", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ seriesId: product.id }),
          });
          const demoJson = await demoRes.json();

          if (!demoRes.ok || !demoJson?.success) {
            setCheckoutState({
              stage: "error",
              product,
              code: demoJson?.code || "CHECKOUT_FAILED",
              message: demoJson?.error || "Could not complete purchase.",
            });
            return;
          }

          await loadStudentPurchases(session.access_token);
          setCheckoutState({
            stage: "success",
            product,
            orderId: demoJson.purchase?.order_id || `ORD-${product.id}`,
            paymentId: demoJson.purchase?.payment_id || `PAY-${product.id}`,
            amountPaid: Number(
              demoJson.product?.priceInr ?? product.sellingPrice
            ),
            alreadyVerified: Boolean(demoJson.alreadyVerified),
            emailSent: Boolean(demoJson.emailReceipt?.sent),
            emailTo: demoJson.emailReceipt?.to || session.user.email || "",
          });
          return;
        }

        if (!orderRes.ok || !orderJson?.success || !orderJson?.order) {
          setCheckoutState({
            stage: "error",
            product,
            code: orderJson?.code || "ORDER_CREATION_FAILED",
            message: orderJson?.error || "Could not create payment order.",
          });
          return;
        }

        if (typeof window === "undefined" || !(window as any).Razorpay) {
          setCheckoutState({
            stage: "error",
            product,
            code: "GATEWAY_SCRIPT_UNAVAILABLE",
            message:
              "Payment script could not load. Please check your connection and try again.",
          });
          return;
        }

        const authoritativePrice = Number(
          orderJson.product?.priceInr ?? product.sellingPrice
        );
        setCheckoutState({ stage: "gateway_open", product });

        const rzp = new (window as any).Razorpay({
          key: razorpayKey,
          amount: orderJson.order.amount,
          currency: orderJson.order.currency,
          name: "ExamBoost",
          description: product.title,
          order_id: orderJson.order.id,
          prefill: {
            name:
              session.user.user_metadata?.full_name ||
              session.user.user_metadata?.first_name ||
              "Student",
            email: session.user.email || "",
          },
          theme: { color: accentColor },
          modal: {
            ondismiss: () => {
              setCheckoutState({
                stage: "error",
                product,
                code: "PAYMENT_CANCELLED",
                message:
                  "Checkout window was closed before completion. No charge was made.",
              });
            },
          },
          handler: async (response: any) => {
            setCheckoutState({ stage: "verifying", product });
            try {
              const verifyRes = await fetch("/api/razorpay/verify", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${session.access_token}`,
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  userId: session.user.id,
                  seriesId: product.id,
                  amount: authoritativePrice,
                }),
              });

              const verifyJson = await verifyRes.json();

              if (verifyRes.status === 202 || verifyJson?.pending) {
                setCheckoutState({
                  stage: "pending",
                  product,
                  message:
                    verifyJson?.error ||
                    "Payment is pending bank confirmation.",
                });
                return;
              }

              if (!verifyRes.ok || !verifyJson?.success) {
                setCheckoutState({
                  stage: "error",
                  product,
                  code: verifyJson?.code || "VERIFICATION_FAILED",
                  message:
                    verifyJson?.error ||
                    "Payment verification failed. Contact billing@examboost.com.",
                });
                return;
              }

              await loadStudentPurchases(session.access_token);
              setCheckoutState({
                stage: "success",
                product,
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                amountPaid: authoritativePrice,
                alreadyVerified: Boolean(verifyJson.alreadyVerified),
                emailSent: Boolean(verifyJson.emailReceipt?.sent),
                emailTo: verifyJson.emailReceipt?.to || session.user.email || "",
              });
            } catch {
              setCheckoutState({
                stage: "error",
                product,
                code: "NETWORK_ERROR",
                message:
                  "Network error while verifying payment. Check My Purchases before retrying.",
              });
            }
          },
        });

        rzp.on("payment.failed", (resp: any) => {
          setCheckoutState({
            stage: "error",
            product,
            code: resp?.error?.code || "PAYMENT_FAILED",
            message:
              resp?.error?.description ||
              "Payment failed. If funds were deducted, contact billing@examboost.com.",
          });
        });

        rzp.open();
      } catch {
        setCheckoutState({
          stage: "error",
          product,
          code: "NETWORK_ERROR",
          message: "Network error while initiating order. Please try again.",
        });
      }
    },
    [accentColor, loadStudentPurchases, routePath, router]
  );

  const goToDashboard = useCallback(() => {
    router.push("/dashboard");
  }, [router]);

  return {
    products,
    catalogError,
    isOwned,
    detailProduct,
    setDetailProduct,
    checkoutState,
    setCheckoutState,
    handleBuyNow,
    executeRazorpayCheckout,
    scrollToSection,
    goToDashboard,
  };
}

export type CategoryCatalogCheckoutController = ReturnType<
  typeof useCategoryCatalogCheckout
>;

export function CategoryCheckoutShell({
  controller,
}: {
  controller: CategoryCatalogCheckoutController;
}) {
  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />
      <ProductDetailsModal
        product={controller.detailProduct}
        isOwned={
          controller.detailProduct
            ? controller.isOwned(controller.detailProduct.id)
            : false
        }
        onClose={() => controller.setDetailProduct(null)}
        onBuyNow={(p) => {
          controller.setDetailProduct(null);
          controller.handleBuyNow(p);
        }}
        onGoToDashboard={controller.goToDashboard}
      />
      <CheckoutModals
        state={controller.checkoutState}
        onClose={() => controller.setCheckoutState({ stage: "idle" })}
        onConfirmPay={controller.executeRazorpayCheckout}
        onRetry={controller.handleBuyNow}
        onGoToDashboard={controller.goToDashboard}
      />
    </>
  );
}

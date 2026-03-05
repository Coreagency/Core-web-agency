"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import {
  authSignInSchema,
  forgotPasswordSchema,
  type ForgotPasswordValues,
  type SignInValues
} from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AuthCard({ locale }: { locale: string }) {
  const t = useTranslations();
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next") || `/${locale}/dashboard`;
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  const signInForm = useForm<SignInValues>({
    resolver: zodResolver(authSignInSchema),
    defaultValues: { email: "", password: "" }
  });
  const forgotForm = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" }
  });

  const handleAuthError = (error: { message?: string } | null) => {
    const msg = error?.message?.toLowerCase() ?? "";
    if (msg.includes("already registered") || msg.includes("already exists")) {
      toast.error(t("authPage.errorEmailExists"));
      return;
    }
    if (msg.includes("invalid") && msg.includes("password")) {
      toast.error(t("authPage.errorPassword"));
      return;
    }
    toast.error(error?.message ?? t("authPage.error"));
  };

  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>{t("authPage.title")}</CardTitle>
        <CardDescription>{t("authPage.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="login">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">{t("common.login")}</TabsTrigger>
            <TabsTrigger value="forgot">{t("common.forgotPassword")}</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form
              className="space-y-4"
              onSubmit={signInForm.handleSubmit(async (values) => {
                setLoading(true);
                const { error } = await supabase.auth.signInWithPassword(values);
                setLoading(false);
                if (error) return handleAuthError(error);
                toast.success(t("authPage.loginSuccess"));
                router.push(next);
                router.refresh();
              })}
            >
              <div className="space-y-2">
                <Label htmlFor="login-email">{t("authPage.email")}</Label>
                <Input id="login-email" type="email" {...signInForm.register("email")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">{t("authPage.password")}</Label>
                <Input id="login-password" type="password" {...signInForm.register("password")} />
              </div>
              <Button className="w-full" disabled={loading}>
                {loading ? t("common.loading") : t("authPage.loginButton")}
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="forgot">
            <form
              className="space-y-4"
              onSubmit={forgotForm.handleSubmit(async ({ email }) => {
                setLoading(true);
                const { error } = await supabase.auth.resetPasswordForEmail(email, {
                  redirectTo: `${window.location.origin}/${locale}/auth`
                });
                setLoading(false);
                if (error) return handleAuthError(error);
                toast.success(t("authPage.forgotSuccess"));
              })}
            >
              <div className="space-y-2">
                <Label htmlFor="forgot-email">{t("authPage.email")}</Label>
                <Input id="forgot-email" type="email" {...forgotForm.register("email")} />
              </div>
              <Button className="w-full" disabled={loading}>
                {loading ? t("common.loading") : t("authPage.forgotButton")}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

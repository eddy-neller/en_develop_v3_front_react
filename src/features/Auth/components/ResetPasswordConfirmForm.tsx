import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { CheckCircle } from "lucide-react";
import AuthSubmitButton from "@/features/Auth/components/AuthSubmitButton";
import PasswordInput from "@/components/PasswordInput";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Alert, AlertDescription } from "@/components/ui/alert";
import AuthFormCard from "@/features/Auth/components/Layout/AuthFormCard";
import { toast } from "sonner";
import {
  createPasswordResetConfirmSchema,
  type PasswordResetConfirmFormData,
} from "@/features/Auth/schemas/passwordReset";
import { confirmPasswordReset } from "@/features/Auth/lib/api/auth";
import { handleAxiosError } from "@/lib/utils/axiosErrorHandler";
import { useTranslation } from "react-i18next";

interface ResetPasswordConfirmFormProps {
  token: string;
}

export default function ResetPasswordConfirmForm({
  token,
}: ResetPasswordConfirmFormProps) {
  const navigate = useNavigate();
  const { t } = useTranslation("auth-forgotPassword");

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordResetConfirmFormData>({
    resolver: zodResolver(createPasswordResetConfirmSchema(t)),
  });

  // useWatch plutôt que watch() : le React Compiler sait le mémoïser.
  const passwordWatch = useWatch({ control, name: "newPassword" });
  const confirmPasswordWatch = useWatch({
    control,
    name: "confirmNewPassword",
  });

  // Écart affiché pendant la saisie, calculé au rendu plutôt que recopié dans
  // les erreurs par un effet ; le schéma Zod reste seul juge à la soumission.
  const passwordsDiffer =
    !!confirmPasswordWatch && passwordWatch !== confirmPasswordWatch;
  const confirmNewPasswordError =
    errors.confirmNewPassword ??
    (passwordsDiffer
      ? { message: t("forms.resetConfirm.confirmNewPassword.match") }
      : undefined);

  const mutation = useMutation({
    mutationFn: (data: PasswordResetConfirmFormData) =>
      confirmPasswordReset({
        token,
        newPassword: data.newPassword,
        confirmNewPassword: data.confirmNewPassword,
      }),
    onSuccess: () => {
      toast.success(t("forms.resetConfirm.toast.success"), {
        description: t("forms.resetConfirm.success.redirecting"),
      });
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    },
    onError: (error) => {
      handleAxiosError(
        error,
        setError,
        true,
        t("forms.resetConfirm.error.message")
      );
    },
  });

  const onSubmit = (data: PasswordResetConfirmFormData) => {
    mutation.mutate(data);
  };

  const isBusy = isSubmitting || mutation.isPending;

  if (mutation.isSuccess) {
    return (
      <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <div className="text-center">
          <CheckCircle className="mx-auto mb-3 h-12 w-12 text-green-600 dark:text-green-400" />
          <AlertDescription className="font-semibold mb-2">
            {t("forms.resetConfirm.success.title")}
          </AlertDescription>
          <AlertDescription className="text-sm">
            {t("forms.resetConfirm.success.message")}
          </AlertDescription>
          <AlertDescription className="mt-2 text-xs text-muted-foreground">
            {t("forms.resetConfirm.success.redirecting")}
          </AlertDescription>
        </div>
      </Alert>
    );
  }

  return (
    <AuthFormCard>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FieldGroup>
          {/* New Password */}
          <Field data-invalid={!!errors.newPassword}>
            <FieldLabel htmlFor="newPassword">
              {t("forms.resetConfirm.newPassword.label")}
            </FieldLabel>
            <FieldContent>
              <PasswordInput
                id="newPassword"
                placeholder={t("forms.resetConfirm.newPassword.placeholder")}
                autoComplete="new-password"
                aria-invalid={!!errors.newPassword}
                showLabel={t("forms.resetConfirm.newPassword.show")}
                hideLabel={t("forms.resetConfirm.newPassword.hide")}
                {...register("newPassword", { deps: "confirmNewPassword" })}
              />
              <FieldError
                errors={errors.newPassword ? [errors.newPassword] : undefined}
              />
              <FieldDescription>
                {t("forms.resetConfirm.hint.text")}
              </FieldDescription>
            </FieldContent>
          </Field>

          {/* Confirm New Password */}
          <Field data-invalid={!!confirmNewPasswordError}>
            <FieldLabel htmlFor="confirmNewPassword">
              {t("forms.resetConfirm.confirmNewPassword.label")}
            </FieldLabel>
            <FieldContent>
              <PasswordInput
                id="confirmNewPassword"
                placeholder={t(
                  "forms.resetConfirm.confirmNewPassword.placeholder"
                )}
                autoComplete="new-password"
                aria-invalid={!!confirmNewPasswordError}
                showLabel={t("forms.resetConfirm.confirmNewPassword.show")}
                hideLabel={t("forms.resetConfirm.confirmNewPassword.hide")}
                {...register("confirmNewPassword")}
              />
              <FieldError
                errors={
                  confirmNewPasswordError
                    ? [confirmNewPasswordError]
                    : undefined
                }
              />
            </FieldContent>
          </Field>
        </FieldGroup>

        <AuthSubmitButton
          isBusy={isBusy}
          label={t("forms.resetConfirm.submit.label")}
          busyLabel={t("forms.resetConfirm.submit.busy")}
          icon={<CheckCircle />}
        />
      </form>
    </AuthFormCard>
  );
}

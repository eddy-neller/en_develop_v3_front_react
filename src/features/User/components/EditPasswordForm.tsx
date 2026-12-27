import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { Key } from "lucide-react";
import LoadingButton from "@/components/LoadingButton";
import PasswordInput from "@/components/PasswordInput";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { updatePassword } from "@/features/User/lib/api/user";
import {
  createEditPasswordFormSchema,
  type EditPasswordFormData,
} from "@/features/User/schemas/password";
import { toast } from "sonner";
import { handleAxiosError } from "@/lib/utils/axiosErrorHandler";
import { useTranslation } from "react-i18next";

export default function EditPasswordForm() {
  const navigate = useNavigate();
  const { t } = useTranslation("user");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EditPasswordFormData>({
    resolver: zodResolver(createEditPasswordFormSchema(t)),
    // Validation en temps réel pilotée par le schéma Zod (source unique de vérité)
    mode: "onChange",
  });

  const mutation = useMutation({
    mutationFn: (data: EditPasswordFormData) => updatePassword(data),
    onSuccess: () => {
      toast.success(t("forms.editPassword.toast.success"));
      navigate("/user/profile");
    },
    onError: (error: unknown) => {
      handleAxiosError(
        error,
        setError,
        true,
        t("forms.editPassword.toast.error")
      );
    },
  });

  const onSubmit = (data: EditPasswordFormData) => {
    mutation.mutate(data);
  };

  const isBusy = isSubmitting || mutation.isPending;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>
          <h1>{t("breadcrumb.editPassword")}</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-6">
          {t("forms.editPassword.intro")}
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            {/* Mot de passe actuel */}
            <Field data-invalid={!!errors.currentPassword}>
              <FieldLabel htmlFor="currentPassword">
                {t("forms.editPassword.current.label")}
              </FieldLabel>
              <FieldContent>
                <PasswordInput
                  id="currentPassword"
                  placeholder={t("forms.editPassword.current.placeholder")}
                  autoComplete="current-password"
                  aria-invalid={!!errors.currentPassword}
                  showLabel={t("forms.editPassword.current.show")}
                  hideLabel={t("forms.editPassword.current.hide")}
                  {...register("currentPassword")}
                />
                <FieldError
                  errors={
                    errors.currentPassword
                      ? [errors.currentPassword]
                      : undefined
                  }
                />
              </FieldContent>
            </Field>

            <Separator className="my-6" />

            {/* Nouveau mot de passe */}
            <Field data-invalid={!!errors.newPassword}>
              <FieldLabel htmlFor="newPassword">
                {t("forms.editPassword.new.label")}
              </FieldLabel>
              <FieldContent>
                <PasswordInput
                  id="newPassword"
                  placeholder={t("forms.editPassword.new.placeholder")}
                  autoComplete="new-password"
                  aria-invalid={!!errors.newPassword}
                  showLabel={t("forms.editPassword.new.show")}
                  hideLabel={t("forms.editPassword.new.hide")}
                  {...register("newPassword")}
                />
                <FieldError
                  errors={errors.newPassword ? [errors.newPassword] : undefined}
                />
                <FieldDescription>
                  {t("forms.editPassword.new.hint")}
                </FieldDescription>
              </FieldContent>
            </Field>

            {/* Confirmation du nouveau mot de passe */}
            <Field data-invalid={!!errors.confirmNewPassword}>
              <FieldLabel htmlFor="confirmNewPassword">
                {t("forms.editPassword.confirm.label")}
              </FieldLabel>
              <FieldContent>
                <PasswordInput
                  id="confirmNewPassword"
                  placeholder={t("forms.editPassword.confirm.placeholder")}
                  autoComplete="new-password"
                  aria-invalid={!!errors.confirmNewPassword}
                  showLabel={t("forms.editPassword.confirm.show")}
                  hideLabel={t("forms.editPassword.confirm.hide")}
                  {...register("confirmNewPassword")}
                />
                <FieldError
                  errors={
                    errors.confirmNewPassword
                      ? [errors.confirmNewPassword]
                      : undefined
                  }
                />
              </FieldContent>
            </Field>
          </FieldGroup>

          {/* Actions */}
          <div className="pt-4 mt-6">
            <LoadingButton
              type="submit"
              size="lg"
              className="w-full"
              isBusy={isBusy}
              label={t("forms.editPassword.submit.label")}
              busyLabel={t("forms.editPassword.submit.busy")}
              icon={<Key className="h-4 w-4" />}
            />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

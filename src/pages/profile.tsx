import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, KeyRound, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AppLayout from "@/components/app-layout";
import { useAuth } from "@/lib/auth-context";
import { saveUser } from "@/lib/storage";
import { PROGRAMMES } from "@/lib/data";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  programme: z.string().optional(),
  placementDate: z.string().optional(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.newPassword === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function Profile() {
  const { user, login } = useAuth();
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name ?? "",
      programme: user?.programme ?? "",
      placementDate: user?.placementDate ?? "",
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  function onProfileSubmit(values: ProfileFormValues) {
    if (!user) return;
    const updated = { ...user, name: values.name, programme: values.programme, placementDate: values.placementDate };
    saveUser(updated);
    login(updated);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  }

  function onPasswordSubmit(values: PasswordFormValues) {
    if (!user) return;
    setPasswordError("");
    if (values.currentPassword !== user.password) {
      setPasswordError("Current password is incorrect.");
      return;
    }
    const updated = { ...user, password: values.newPassword };
    saveUser(updated);
    login(updated);
    passwordForm.reset();
    setPasswordSaved(true);
    setTimeout(() => setPasswordSaved(false), 3000);
  }

  const initials = user?.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) ?? "?";

  return (
    <AppLayout>
      <div className="space-y-6 max-w-xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[hsl(213,31%,15%)]">Profile &amp; Settings</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Update your personal details and account settings.
          </p>
        </div>

        {/* Avatar / identity */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[hsl(211,100%,40%)] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {initials}
          </div>
          <div>
            <div className="font-bold text-[hsl(213,31%,15%)] text-lg">{user?.name}</div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
            {user?.programme && (
              <div className="text-xs text-[hsl(211,100%,40%)] font-medium mt-0.5">{user.programme}</div>
            )}
          </div>
        </div>

        {/* Profile details */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[hsl(211,100%,40%)]" />
              <CardTitle className="text-base font-semibold">Personal Details</CardTitle>
            </div>
            <CardDescription className="text-xs">Update your name, programme, and expected placement date.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                <FormField
                  control={profileForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full name</FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="input-profile-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="programme"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Programme</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-programme">
                            <SelectValue placeholder="Select your health programme" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PROGRAMMES.map((p) => (
                            <SelectItem key={p} value={p}>{p}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="placementDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expected placement start date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} data-testid="input-placement-date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center gap-3">
                  <Button type="submit" data-testid="button-save-profile">Save changes</Button>
                  {profileSaved && (
                    <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium" data-testid="text-profile-saved">
                      <CheckCircle2 className="w-4 h-4" />
                      Saved
                    </span>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Change password */}
        <Card className="border-[hsl(214,20%,90%)]">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[hsl(211,100%,40%)]" />
              <CardTitle className="text-base font-semibold">Change Password</CardTitle>
            </div>
            <CardDescription className="text-xs">Update your account password.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...passwordForm}>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                {passwordError && (
                  <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
                    {passwordError}
                  </div>
                )}
                <FormField
                  control={passwordForm.control}
                  name="currentPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current password</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} data-testid="input-current-password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="At least 8 characters" {...field} data-testid="input-new-password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm new password</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} data-testid="input-confirm-new-password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex items-center gap-3">
                  <Button type="submit" variant="outline" data-testid="button-change-password">Update password</Button>
                  {passwordSaved && (
                    <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium" data-testid="text-password-saved">
                      <CheckCircle2 className="w-4 h-4" />
                      Password updated
                    </span>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Account info */}
        <Card className="border-[hsl(214,20%,90%)] bg-[hsl(210,20%,98%)]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-[hsl(213,31%,20%)]">Account created:</span>{" "}
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "—"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              All data is stored locally on this device. For academic use only.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

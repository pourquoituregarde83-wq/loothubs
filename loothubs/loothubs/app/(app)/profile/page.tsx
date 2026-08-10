import { type Metadata } from "next";
import { ProfileForm } from "@/components/dashboard/profile-form";

export const metadata: Metadata = {
  title: "Profil",
};

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Profil</h1>
      <p className="mt-1.5 text-[14px] text-muted">
        Gérez vos informations personnelles et vos préférences de sécurité.
      </p>

      <div className="mt-8">
        <ProfileForm />
      </div>
    </div>
  );
}

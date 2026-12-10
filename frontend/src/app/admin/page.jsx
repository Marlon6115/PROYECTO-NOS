"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import styles from "./page.module.scss";

export default function AdminPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const verificarAdministrador = async () => {
      const token = localStorage.getItem("userSessionToken");

      if (!token) {
        router.replace("/");
        return;
      }

      try {
        await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/auth/admin`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setAuthorized(true);
      } catch (error) {
        const status = error.response?.status;

        if (status === 401) {
          localStorage.removeItem("userSessionToken");
          localStorage.removeItem("userProfile");
        }

        router.replace("/");
      }
    };

    verificarAdministrador();
  }, [router]);

  if (!authorized) return null;

  return (
    <main className={styles.adminPage}>
      <section className={styles.adminCard}>
        <h1>Sección administrador</h1>
      </section>
    </main>
  );
}

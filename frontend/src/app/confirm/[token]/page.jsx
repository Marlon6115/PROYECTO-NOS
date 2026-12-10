"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useConfirm } from "@/services/useConfirm";
import styles from "./page.module.scss";

export default function ConfirmPage() {
  const params = useParams();
  const token = params?.token;
  const { confirmEmail, loading } = useConfirm();
  const started = useRef(false);
  const [message, setMessage] = useState("Confirmando tu correo...");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!token || started.current) return;

    started.current = true;

    if (!/^[a-f0-9]{64}$/i.test(token)) {
      setConfirmed(false);
      setMessage("El enlace de confirmación no es válido.");
      return;
    }

    const confirmarCorreo = async () => {
      try {
        const respuesta = await confirmEmail(token.toLowerCase());
        setConfirmed(true);
        setMessage(respuesta.mensaje);
      } catch (error) {
        setConfirmed(false);
        setMessage(error.message);
      }
    };

    confirmarCorreo();
  }, [token]);

  return (
    <main className={styles.confirmPage}>
      <section className={styles.confirmCard}>
        <div className={styles.logo}>NOS</div>

        {loading ? (
          <div className={styles.loader} aria-label="Confirmando correo" />
        ) : (
          <div
            className={`${styles.icon} ${confirmed ? styles.success : styles.error}`}
            aria-hidden="true"
          >
            {confirmed ? "✓" : "!"}
          </div>
        )}

        <h1>
          {confirmed
            ? "Correo confirmado"
            : loading
              ? "Confirmando cuenta"
              : "No se pudo confirmar"}
        </h1>

        <p>{message}</p>

        <Link className={styles.homeButton} href="/">
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}

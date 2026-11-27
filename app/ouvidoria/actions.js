"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";

const TIPOS_VALIDOS = ["Elogio", "Sugestão", "Reclamação"];

function obterMural() {
  if (!Array.isArray(globalThis.__muralOuvidoria)) {
    globalThis.__muralOuvidoria = [];
  }

  return globalThis.__muralOuvidoria;
}

function lerCampo(formData, campo) {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor.trim() : "";
}

export async function listarManifestacoes() {
  return obterMural().map((item) => ({ ...item }));
}

export async function registrarManifestacao(estadoAnterior, formData) {
  const dados =
    formData && typeof formData.get === "function"
      ? formData
      : estadoAnterior && typeof estadoAnterior.get === "function"
        ? estadoAnterior
        : null;

  if (!dados) {
    return {
      ok: false,
      erro: "Não foi possível ler o formulário.",
    };
  }

  const nome = lerCampo(dados, "nome");
  const tipo = lerCampo(dados, "tipo");
  const mensagem = lerCampo(dados, "mensagem");

  if (mensagem.length < 10) {
    return {
      ok: false,
      erro: "A mensagem deve ter pelo menos 10 caracteres.",
    };
  }

  if (!TIPOS_VALIDOS.includes(tipo)) {
    return {
      ok: false,
      erro: "Selecione um tipo de manifestação válido.",
    };
  }

  obterMural().unshift({
    id: randomUUID(),
    nome,
    tipo,
    mensagem,
    criadoEm: new Date().toISOString(),
  });

  revalidatePath("/ouvidoria");

  return { ok: true, erro: null };
}

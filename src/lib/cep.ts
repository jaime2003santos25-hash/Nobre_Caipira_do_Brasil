/**
 * Consulta de CEP na API ViaCEP: limpa o valor, valida 8 dígitos e monta o endereço encontrado.
 */
export type CepLookupResult = {
  ok: boolean;
  address: string;
  message: string;
};

type ViaCepResponse = {
  erro?: boolean;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
};

export function sanitizeCep(value: string): string {
  return value.replace(/\D/g, "");
}

export async function lookupCep(cep: string): Promise<CepLookupResult> {
  const cleanCep = sanitizeCep(cep);

  if (cleanCep.length !== 8) {
    return {
      ok: false,
      address: "",
      message: "Digite um CEP válido com 8 números.",
    };
  }

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${cleanCep}/json/`,
    );

    if (!response.ok) {
      throw new Error("Falha na consulta do CEP");
    }

    const data = (await response.json()) as ViaCepResponse;

    if (data.erro) {
      return {
        ok: false,
        address: "",
        message: "CEP não encontrado. Confira e tente novamente.",
      };
    }

    const address = [
      data.logradouro,
      data.bairro,
      data.localidade,
      data.uf,
    ]
      .filter(Boolean)
      .join(", ");

    return {
      ok: true,
      address,
      message: "Endereço localizado. Informe o número da residência.",
    };
  } catch {
    return {
      ok: false,
      address: "",
      message: "Não foi possível consultar o CEP. Tente novamente.",
    };
  }
}

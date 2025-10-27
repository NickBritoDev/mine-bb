export default async function postMciCliente(cpf: number, token: string, mciCorrespondente: number): Promise<any> {
  if (!cpf) return

  try {
    const response = await fetch("https://correspondente.bb.com.br/api/cfe-cbo/api/v3/emprestimo/credito-novo/consultar-mci-cliente", {
      "headers": {
        "accept": "application/json, text/plain, */*",
        "accept-language": "pt-BR,pt;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
        "authorization": `Bearer ${token}`,
        "cfe-cbo-site-token-v2": "",
        "content-type": "application/json",
        "sec-ch-ua": "\"Microsoft Edge\";v=\"141\", \"Not?A_Brand\";v=\"8\", \"Chromium\";v=\"141\"",
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": "\"Windows\"",
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-origin",
        "cookie": "_evga_df80={%22uuid%22:%22013493d39e2901d7%22}; _sfid_2f9e={%22anonymousId%22:%22013493d39e2901d7%22%2C%22consents%22:[]}; _gcl_au=1.1.1615043094.1754315946; _tt_enable_cookie=1; _ttp=01K1TP1ZATGWEPGQB81SG58KY9_.tt.2; ttcsid=1754937301932::oQ8vPJvJ0Eqv9VEVa3jn.2.1754937301934; ttcsid_C9ES1K3C77U12DDTH7OG=1754937301930::a2CWttTaxCetuUd2OBhg.2.1754937315586; _ga=GA1.3.404472825.1754315946; _clck=14cb56r%5E2%5Eg0f%5E0%5E2042; _ga_WNT15F74XM=GS2.1.s1761329055$o3$g1$t1761329066$j49$l0$h0; __cf_bm=gtjSCHhSKKXSUjgqw6cHnDx6ov82NhlXzkKRbm3yrtQ-1761574840-1.0.1.1-l4drwCG8bAZMouYTvunjg9QfDkE1Agc6JuEkqqfz.ezTmlhaSHSLriXii19Mtv9.NSOX0h7i7QBc2oomgtmOfMJ7Kzizw_fL3Y5YXvUs_PE; cf_clearance=tkxS.PmEIWn9AvRIUiuWwxjhsE3Nct_HyDXssIHpoZA-1761574841-1.2.1.1-uEdRUw7tLhR0vy9_J77sUsvKl3y3Py83DCSGGk7ToxPMTe4es9kaPxvqCklDAcVTqYMfqhg5rAgz9G3xMiE8Lqq7tkgV0AtpyVO7Nx8PJjYVLAK0nKqg2FIi88MQpBj7NYbnza.sFGt9ZrccTZH_S2xNoVG1wH_PohrhISb5huTnNYvIURlDqP1ioJEO_LlyGDDzpavydqs6H4O5rLz78vcFXmE3YJO0BDPBgMfSbQc; 52571b42094fdec4937909ca65509fdf=d75ea0d5d63dd791e5241a970b5970bc; f071c46d12e967cdddd1ceefdfbc7e53=4ebcca44489de313c36d036e180131eb; TS01ece72c=01a4d9f83aa95250082614cb7b349d940e32337e487fabcee60140dd153b3244691e5f872009fa4036570661ce43ed3395023ccaff6da58fc14bd92eab551dc96e400f83c7641ec84bf4b43ee59c5fb2c8ec4f2650a5e84ca4622586308792b9be04c68d8609a0c18acf88494fc0931b931992cf44; 13a0c05899e90eba5c224ffda3ad5d4e=cd6ed3d110e12b995dbea2766b93091b",
        "Referer": "https://correspondente.bb.com.br/cdc-portal-coban/pages/credito"
      },
      "body": `{\"cpf\":${cpf},\"prefixoAgencia\":0,\"numeroConta\":0,\"indicadorTipoCredito\":1,\"mciCorrespondente\":${mciCorrespondente},\"prefixoAgenciaMovimento\":300}`,
      "method": "POST"
    });

    return await response.json()
  } catch (error) {
    console.log('Erro ao consultar MCI cliente:', error)
    return { success: false, error: 'Falha ao consultar MCI cliente' }
  }
}
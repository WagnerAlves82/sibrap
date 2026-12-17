import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo, Public_Sans, IBM_Plex_Mono, Poppins } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AvisoCookies } from "@/components/cookies-consentimento";
import { MetaPixel } from "@/components/meta-pixel";
import { PopupSaida } from "@/components/popup-saida";
import { Natan } from "@/components/natan";
import { MenuInferior } from "@/components/menu-inferior";
import { CapturarOrigem } from "@/components/capturar-origem";
import { ConversaoCadastro } from "@/components/conversao-cadastro";
import { ContarVisita } from "@/components/contar-visita";
import "./globals.css";
import { GOOGLE_ADS_ID } from "@/lib/google-ads";
import { clienteAdsense } from "@/lib/adsense";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Usadas na home (identidade "edital oficial") — não afetam o resto do
// app, que continua no tema escuro com a fonte padrão.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Fonte do site (títulos e texto). Archivo e Public Sans continuam carregadas
// só porque o certificado em PDF/HTML usa as duas.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sibrap.tec.br";
const titulo = "SIBRAP — Apostilas e simulados para concursos públicos";
const descricao =
  "Apostilas em PDF para concursos públicos de todo o Brasil, com questões comentadas e simulado online, e cursos online com certificado. A partir de R$ 29,90.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: titulo,
    template: "%s | SIBRAP",
  },
  description: descricao,
  keywords: [
    "concurso público",
    "concurso municipal",
    "apostila digital concurso",
    "apostila PDF concurso",
    "simulado online concurso",
    "edital concurso público",
    "cursos gratuitos concurso",
  ],
  authors: [{ name: "SIBRAP" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: titulo,
    description: descricao,
    url: siteUrl,
    siteName: "SIBRAP",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
  },
  // verificação do site no AdSense (só com ADSENSE_PUB_ID na Vercel; não mostra anúncio)
  ...(clienteAdsense() ? { other: { "google-adsense-account": clienteAdsense()! } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} ${publicSans.variable} ${plexMono.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Script id="consentimento-padrao" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('sibrap_cookies')==='aceito'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'})}}catch(e){}`}
        </Script>
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
try{if(localStorage.getItem('sibrap_cookies')!=='aceito'){fbq('consent','revoke')}}catch(e){fbq('consent','revoke')}
fbq.disablePushState=true; // PageView das navegações sai do <MetaPixel /> (com trackSingle), não do automático da Meta
fbq('init', '733506279098670');
fbq('track', 'PageView');`}
        </Script>
        {/* Pixel do ChatGPT Ads (OpenAI): como o Meta, só mede depois que o visitante aceita os cookies */}
        <Script id="openai-pixel" strategy="beforeInteractive">
          {`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");
var ok=false;try{ok=localStorage.getItem('sibrap_cookies')==='aceito'}catch(e){}
oaiq("consent",ok);
oaiq("init",{pixelId:"1JMhzWQcs1S6KtpCGWSfuy",debug:true});`}
        </Script>
        {children}
        <AvisoCookies />
        {/* Wagner, 18/11/2026: sem botão de WhatsApp; atendimento pelo Natan e, em último caso, formulário por e-mail */}
        <Natan />
        {/* menu de rodapé estilo app no celular, em todo o site público (23/11/2026) */}
        <MenuInferior />
        <PopupSaida />
        <MetaPixel />
        <CapturarOrigem />
        <ConversaoCadastro />
        <ContarVisita />
      </body>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      ) : (
        <Script id="gtag-loader" src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      )}
      <Script id="google-ads-config" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('config','${GOOGLE_ADS_ID}');`}
      </Script>
    </html>
  );
}

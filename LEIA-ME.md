# Rush Adventure: como gerar o APK

## Pela internet (sem instalar nada), use um computador
1. Crie uma conta em github.com e um repositório novo.
2. Envie todo o conteúdo desta pasta, incluindo a pasta oculta `.github`.
3. Abra a aba **Actions**, escolha **Gerar APK** e espere terminar.
4. Baixe o arquivo **rush-adventure-apk**, descompacte e instale o APK no celular
   (o Android pede permissão para instalar de fonte desconhecida).

## No seu computador (Node 22 e Android Studio)
    npm install
    npx cap add android
    node preparar.js
    npx cap sync android
    npx cap open android
No Android Studio: Build > Build APK(s).

## Play Store
- O APK acima é de teste. A loja pede um **AAB assinado**:
  Build > Generate Signed App Bundle. Guarde bem a chave e a senha.
- Antes de publicar, troque o `appId` em capacitor.config.json se quiser outro:
  depois de publicado ele não muda.
- Troque o ícone padrão do Capacitor pelo ícone do jogo.

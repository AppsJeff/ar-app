// A&R App — configuração (já preenchida para o projeto anr-app-255bb).
// 1) Configuração do Firebase.
window.CONFIG = {
  firebase: {
    apiKey: "AIzaSyBjqBJayixYEBavA4Rohg_UsIWkPwbsNuU",
    authDomain: "anr-app-255bb.firebaseapp.com",
    projectId: "anr-app-255bb",
    storageBucket: "anr-app-255bb.firebasestorage.app",
    messagingSenderId: "881045166820",
    appId: "1:881045166820:web:2247b62140c3ffb23daaf1"
  },
  // 2) Modelo do Gemini usado pelo A&R Digital. Se o Google lançar um mais novo, é só trocar o nome.
  modelo: "gemini-3.5-flash",
  // 3) Produtores que aparecem na lista.
  produtores: ["Stefan", "Masha 10", "DJ 2F", "Caetano", "Tonhão"],
  // 4) Nome que aparece em "última modificação" e no diário, por e-mail.
  nomes: { "jefferson.junior@mousik.com": "Jeferson", "ojohngloria@gmail.com": "John" },
  // 5) Projetos (código curto: nome). Para criar um projeto novo, acrescente uma linha.
  projetos: { jc: "Júlia Cenni", ps: "Piseudo" }
};

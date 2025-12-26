document.addEventListener("DOMContentLoaded", () => {

    const abrirBusca = document.getElementById("abrirBusca");
    const modal = document.getElementById("modal");
    const form = document.getElementById("formBuscaLocal");
    const campo = document.getElementById("campoBusca");

    const normalizar = (s) =>
        s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    abrirBusca?.addEventListener("click", () => {
        modal.style.display = "block";
        campo.focus();
    });

    form?.addEventListener("submit", async (e) => {
        e.preventDefault();

        const termoOriginal = campo.value.trim();
        const termo = normalizar(termoOriginal);
        if (!termo) return;

        const arquivos = [
            "modelos/modelos-documentos-ler1.html",
            "modelos/modelos-documentos-ler2.html",
            "modelos/modelos-documentos-ler3.html",
            "modelos/modelos-documentos-ler4.html",
            "modelos/modelos-documentos-ler5.html"
        ];

        let resultados = [];

        for (const arq of arquivos) {
            try {
                const r = await fetch(arq);
                const html = normalizar(await r.text());

                if (html.includes(termo)) {
                    resultados.push(arq);
                }
            } catch {}
        }

        if (resultados.length === 1) {
            // abre direto se só tiver um
            window.location.href = `${resultados[0]}?q=${encodeURIComponent(termoOriginal)}`;
        } else if (resultados.length > 1) {
            // se tiver vários, abre o primeiro (simples)
            window.location.href = `${resultados[0]}?q=${encodeURIComponent(termoOriginal)}`;
        } else {
            alert("Nenhum documento encontrado");
        }
    });

});

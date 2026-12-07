// Envío del formulario "Contame tu idea" con FormSubmit (formsubmit.co).
// Gratis: los datos llegan por mail y las fotos como archivos adjuntos.
// Límite de FormSubmit: 10 MB en total de adjuntos por envío, por eso las
// fotos se achican antes de mandarlas.

/** Fotos HEIC/HEIF (formato de los iPhone), por tipo o por extensión. */
export const esHeic = (file: File) =>
  /image\/hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name);

/**
 * Convierte una foto HEIC a JPG en el navegador, para que se pueda previsualizar,
 * comprimir y abrir en cualquier lado. La librería se carga solo cuando hace falta.
 */
export async function heicAJpeg(file: File): Promise<File> {
  const { default: heic2any } = await import("heic2any");
  const resultado = await heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 });
  const blob = Array.isArray(resultado) ? resultado[0] : resultado;
  return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
}

const LIMITE_TOTAL_BYTES = 9 * 1024 * 1024; // margen bajo los 10 MB
const LADO_MAXIMO_INICIAL = 2400; // px del lado más largo
const LADO_MINIMO = 900;

const cargarImagen = async (file: File): Promise<ImageBitmap | HTMLImageElement> => {
  if ("createImageBitmap" in window) {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* algunos navegadores no aceptan opciones: probar sin ellas */
    }
  }
  return await new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("No se pudo leer la imagen")); };
    img.src = url;
  });
};

const aJpeg = (img: ImageBitmap | HTMLImageElement, lado: number, calidad: number, nombre: string) =>
  new Promise<File>((resolve, reject) => {
    const w = "naturalWidth" in img ? img.naturalWidth : img.width;
    const h = "naturalHeight" in img ? img.naturalHeight : img.height;
    const escala = Math.min(1, lado / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * escala);
    canvas.height = Math.round(h * escala);
    const ctx = canvas.getContext("2d");
    if (!ctx) return reject(new Error("Canvas no disponible"));
    ctx.fillStyle = "#fff"; // fondo blanco para PNG con transparencia
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => blob
        ? resolve(new File([blob], nombre.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }))
        : reject(new Error("No se pudo comprimir la imagen")),
      "image/jpeg",
      calidad,
    );
  });

/** Achica las fotos hasta que entre todo junto en el límite de FormSubmit. */
export async function comprimirFotos(files: File[]): Promise<File[]> {
  if (files.reduce((t, f) => t + f.size, 0) <= LIMITE_TOTAL_BYTES && files.every((f) => f.size < 3 * 1024 * 1024))
    return files; // ya son livianas: se mandan tal cual
  const imagenes = await Promise.all(files.map(cargarImagen));
  let lado = LADO_MAXIMO_INICIAL;
  let calidad = 0.85;
  for (;;) {
    const salida = await Promise.all(imagenes.map((img, i) => aJpeg(img, lado, calidad, files[i].name)));
    const total = salida.reduce((t, f) => t + f.size, 0);
    if (total <= LIMITE_TOTAL_BYTES || lado <= LADO_MINIMO) return salida;
    if (calidad > 0.7) calidad -= 0.07;
    else lado = Math.round(lado * 0.8);
  }
}

/**
 * Manda el formulario con un POST normal (multipart) dentro de un iframe
 * oculto, que es la forma documentada por FormSubmit para enviar adjuntos,
 * sin que la persona salga de la página.
 */
export function enviarFormSubmit(
  destino: string,
  campos: Record<string, string>,
  fotos: { nombre: string; file: File }[],
): Promise<void> {
  return new Promise((resolve, reject) => {
    const id = "formsubmit-" + Date.now();
    const iframe = document.createElement("iframe");
    iframe.name = id;
    iframe.style.display = "none";
    const form = document.createElement("form");
    form.action = `https://formsubmit.co/${destino.trim()}`;
    form.method = "POST";
    form.enctype = "multipart/form-data";
    form.target = id;
    form.style.display = "none";

    const agregar = (name: string, value: string) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    };
    Object.entries(campos).forEach(([k, v]) => agregar(k, v));
    agregar("_captcha", "false"); // el captcha no se vería dentro del iframe
    agregar("_template", "table");
    agregar("_honey", ""); // trampa anti-spam

    if (fotos.length) {
      if (typeof DataTransfer === "undefined") return reject(new Error("sin-adjuntos"));
      fotos.forEach(({ nombre, file }) => {
        const input = document.createElement("input");
        input.type = "file";
        input.name = nombre;
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        form.appendChild(input);
      });
    }

    const limpiar = () => setTimeout(() => { iframe.remove(); form.remove(); }, 1000);
    const timeout = setTimeout(() => { limpiar(); reject(new Error("timeout")); }, 60000);
    iframe.addEventListener("load", () => { clearTimeout(timeout); limpiar(); resolve(); });

    document.body.appendChild(iframe);
    document.body.appendChild(form);
    form.submit();
  });
}

/* RC Media Tech · configuración editable
   formEndpoint: URL del webhook que recibe el formulario de solicitud (n8n, Formspree, etc.).
   Mientras esté vacío, el formulario funciona en modo vista previa y no envía nada.
   Recibe un POST en JSON con: nombre, empresa, correo, whatsapp, intereses, mensaje, origen y fecha. */
window.RC_CONFIG = {
  formEndpoint: ''
};

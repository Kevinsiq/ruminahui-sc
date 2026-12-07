# Cumplimiento legal — Rumiñahui S.C.

Revisión hecha el 2 de diciembre de 2026 para la web https://ruminahui-sc.pages.dev/ con el marco legal del Ecuador.

> **Aviso:** este documento es una guía práctica, no asesoría legal. Antes de dar todo por cerrado, pide a un abogado que revise los textos de `src/data/legal.json` y los formularios del club.

## Normas que aplican

| Norma | Qué exige al club |
|---|---|
| Ley Orgánica de Protección de Datos Personales (LOPDP, RO 459-S, 26/05/2021) y su Reglamento General (DE 904, 2023) | Informar qué datos se tratan y para qué, pedir consentimiento libre e informado, atender los derechos del titular en 15 días y proteger con más cuidado los datos de menores y de salud |
| Código de la Niñez y Adolescencia (art. 52) | Proteger la imagen y la dignidad de los menores; nunca usarla en proselitismo político o religioso ni en contextos que los expongan |
| Código Ingenios (propiedad intelectual) | Tener permiso para usar fotos, logos de patrocinadores y el escudo |
| Ley de Comercio Electrónico | Identificar al titular de la web y obtener el consentimiento antes de enviar comunicaciones comerciales |

**Multas:** la SPDP (Superintendencia de Protección de Datos Personales) puede multar entre el 0,1 % y el 1 % del volumen de negocio. Ya sancionó a entidades del fútbol en 2025. Para un club barrial el riesgo económico es bajo, pero un reclamo de una familia por fotos de un menor sí es probable. Por eso la prioridad son las autorizaciones.

## Revisión técnica de la web

| Punto | Resultado |
|---|---|
| Cookies | ✅ Ninguna. Ni la web ni Cloudflare guardan cookies (revisado en vivo) |
| localStorage o almacenamiento en el navegador | ✅ No se usa |
| Recursos de terceros al cargar | ✅ Ninguno. Las tipografías e imágenes se sirven desde el propio dominio |
| Analítica, publicidad o píxeles de seguimiento | ✅ No hay |
| Conexión cifrada (HTTPS) | ✅ Sí, gracias a Cloudflare |
| Formularios que guarden datos | ✅ No hay servidor propio. El boletín abre WhatsApp |
| Banner de cookies | ✅ No hace falta, porque no hay cookies no esenciales |

## Hecho en la web

- [x] **Política de privacidad** (`/privacidad`). Incluye responsable, datos tratados, finalidades, base legal, menores, destinatarios (WhatsApp/Meta, Cloudflare, la liga), transferencias internacionales, plazos de conservación, derechos con plazo de 15 días, reclamo ante la SPDP, seguridad y fecha.
- [x] **Aviso legal** (`/aviso-legal`). Incluye titular, condiciones de uso, propiedad intelectual, enlaces externos, responsabilidad y ley ecuatoriana.
- [x] **Política de cookies** (`/cookies`). Declara que no se usan cookies.
- [x] Enlaces a las tres páginas en el pie de todas las páginas.
- [x] **Boletín:** la casilla viene desmarcada y enlaza a la política. Aclara que los datos pasan por WhatsApp (Meta) y cómo darse de baja.
- [x] **Escuela:** aviso de que se pedirá la autorización firmada del representante para inscribir a menores y para usar sus fotos.
- [x] Todo el texto legal se edita en `src/data/legal.json`.

## Pendiente: lo tiene que hacer el club

### Urgente (antes de difundir la web)

- [x] Razón social y representante legal cargados en `legal.json` (Club Deportivo Especializado Formativo «Rumiñahui Sporting Club», presidente César Quiña).
- [ ] **Falta en `legal.json → responsable`:** RUC o número de acuerdo ministerial y la dirección exacta de la sede o cancha. Salen resaltados en amarillo.
- [x] WhatsApp real del club: 098 654 4622 (delegado César Quiña).
- [x] Correo del club: `contacto@ruminahuisc.com` (web y solicitudes de datos), que reenvía a `ruminahuisportingclub@gmail.com` (Cloudflare Email Routing). Alguien de la directiva debe revisar ese Gmail.
- [x] Plantilla real 2026 cargada en `jugadores.json`: solo nombre, apellido, dorsal y puesto. **No se publican** cédulas, fechas de nacimiento, edades, correos ni direcciones de la nómina.
- [ ] **Autorización de cada jugador** para aparecer en la web. En el caso de Andy Chafla (15 años) firma él y conviene que también firme su representante.

### Autorizaciones (lo más importante)

Modelos listos para imprimir: [`AUTORIZACION-IMAGEN.md`](AUTORIZACION-IMAGEN.md).

- [ ] **Ficha de autorización de imagen y datos** para cada jugador adulto: permiso para publicar nombre, dorsal, edad y fotos en la web y las redes.
- [ ] **Ficha de autorización para menores**, firmada por la madre, el padre o el representante legal. Cubre inscripción, datos de salud y uso de fotos y videos. Si el menor tiene 15 años o más, que firme también él o ella.
  - Que la autorización sea **por separado** para la inscripción y para las fotos: se puede inscribir sin aceptar fotos.
  - Indica que se puede retirar en cualquier momento escribiendo al correo del club.
- [ ] **No publicar edad, colegio, dirección ni teléfono de menores.** En la web, la escuela solo muestra categorías y horarios; mantenlo así.
- [ ] **Permiso escrito de cada patrocinador** para mostrar su nombre y logo (un mensaje de WhatsApp o un correo guardado basta).
- [ ] **Fotos:** usa solo fotos propias del club o con permiso de quien las tomó. Nunca tomes fotos de internet.
- [ ] **Escudo:** confirma que el club es dueño del diseño. Si lo hizo un tercero, pide una cesión por escrito. Puedes registrarlo en el SENADI si quieres protegerlo.

### Organización interna

- [ ] Guarda las autorizaciones firmadas (en papel o escaneadas) en un lugar con acceso limitado a la directiva.
- [ ] **Procedimiento para solicitudes de datos:** cuando alguien escriba pidiendo acceder, corregir o borrar sus datos, responde en **15 días como máximo**. Si falta información, pídela una sola vez en los primeros 5 días. Registra la fecha de cada solicitud y de la respuesta.
- [ ] Si alguien pide retirar una foto, quítala de la web (borra el campo `imagen` del JSON) y de las redes.
- [ ] Si se pierde o filtra una lista con datos (por ejemplo, un celular con las fichas), avisa a la SPDP y a los afectados.
- [ ] Borra o destruye las fichas de socios y de la escuela a los 3 años de terminar la relación con el club, como dice la política.
- [ ] Revisa el **grupo de WhatsApp** del boletín: usa una **lista de difusión** o un canal en vez de un grupo, para no exponer el número de cada persona a los demás.
- [ ] **Delegado de protección de datos (DPD):** para un club barrial sin tratamiento a gran escala normalmente no es obligatorio. Si la escuela crece mucho (cientos de niños con datos de salud), consulta con un abogado.

## Si la web cambia

Revisa este documento si añades:

- Estadísticas de visitas (Google Analytics, Meta Pixel, etc.) → hace falta un **banner de cookies con opción de rechazar** y actualizar `/cookies` y `/privacidad`.
- Un formulario que guarde datos (inscripción online, Formspree, Google Forms…) → agrega el proveedor en la sección 6 de la política e incluye la casilla de consentimiento.
- Venta de productos o cobro de cuotas en línea → hacen falta términos de venta, derecho de devolución (Ley Orgánica de Defensa del Consumidor) y facturación.
- Videos de YouTube incrustados → usa el modo `youtube-nocookie.com`.

## Fuentes

- [LOPDP — texto oficial (gob.ec)](https://www.gob.ec/sites/default/files/regulations/2025-01/01%20Ley%20Org%C3%A1nica%20de%20Protecci%C3%B3n%20de%20Datos%20Personales.pdf)
- [Reglamento General a la LOPDP](https://www.cosede.gob.ec/wp-content/uploads/2023/12/REGLAMENTO-GENERAL-A-LA-LEY-ORG%C3%81NICA-DE-PROTECCION-DE-DATOS-PERSONALES_compressed-1.pdf)
- [SPDP — normativa](https://www.spdp.gob.ec/docs/proteccion-de-datos-personales/general/normativa/)
- [SPDP — trámite de solicitudes de titulares](https://www.gob.ec/spdp/tramites/atencion-solicitudes-titulares-datos-personales)
- [Reglamento para el cálculo de multas (Lexis)](https://www.lexis.com.ec/noticias/superintendencia-de-proteccion-de-datos-personales-expide-reglamento-para-calculo-de-multas-por-infracciones-a-la-ley-de-proteccion-de-datos)
- [Sanciones de la SPDP a LigaPro y FEF (ECIJA)](https://files.griddo.ecija.com/ecija-gpa-nota-informativa-datos-sancion-ligrapro-y-fef.pdf)
- [Código de la Niñez y Adolescencia](https://ecuador.justia.com/nacionales/codigos/codigo-ninez-y-adolescencia/gdoc)
- [UNICEF Ecuador — imagen de niñas y niños](https://www.unicef.org/ecuador/pensar-en-la-infancia-la-mejor-elecci%C3%B3n)

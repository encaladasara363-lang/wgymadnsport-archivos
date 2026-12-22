// Máquinas del gimnasio con su video (stickers QR pegados en cada máquina).
// Cada estación = un sticker. Para sumar una: agregar su bloque y volver a generar los stickers.
// v: video (mujer), vh: video con el modelo hombre (opcional).
window.MAQUINAS = [
  { id: "prensa-piernas", nombre: "Prensa de piernas", ej: [
    { n: "Prensa de piernas", s: "3 × 8-10", m: "Cuádriceps · glúteos", e: "Prensa", v: "assets/impulso-total/prensa-piernas.mp4",
      t: "Baja hasta donde puedas mantener espalda y pelvis apoyadas. ⚠️ No bloquees las rodillas al estirar." } ] },
  { id: "sentadilla-pendulo", alias: ["pantorrilla-pie"], nombre: "Máquina péndulo", ej: [
    { n: "Sentadilla péndulo en máquina", s: "3 × 8-10", m: "Cuádriceps · glúteos", e: "Máquina péndulo", v: "assets/maquinas/sentadilla-pendulo.mp4",
      t: "Espalda y hombros apoyados; baja con control y sube empujando con todo el pie. ⚠️ No dejes que las rodillas se vayan hacia adentro." },
    { n: "Elevación de talones de pie", s: "3 × 12-15", m: "Pantorrillas", e: "Máquina péndulo", v: "assets/impulso-total/elevacion-talones-de-pie.mp4",
      t: "Sube y baja en todo el recorrido. ⚠️ No rebotes ni dobles las rodillas." } ] },
  { id: "hack", nombre: "Máquina hack", ej: [
    { n: "Sentadilla hack", s: "3 × 10-12", m: "Cuádriceps · glúteos", e: "Máquina hack", v: "assets/maquinas/sentadilla-hack.mp4",
      t: "Espalda y hombros apoyados en el respaldo, mirando al frente, pies en la plataforma al ancho de las caderas. Baja con control hasta que los muslos queden paralelos y sube empujando con todo el pie. ⚠️ No dejes que las rodillas se vayan hacia adentro ni las bloquees arriba." },
    { n: "Sentadilla hack inversa", s: "3 × 10-12", m: "Glúteos · isquiotibiales", e: "Máquina hack usada al revés", v: "assets/impulso-total/hack-inversa.mp4",
      t: "De frente al respaldo con el pecho apoyado. Lleva la cadera atrás, baja controlando y sube empujando con los talones. ⚠️ No dejes que las rodillas se vayan hacia adentro ni redondees la espalda." } ] },
  { id: "smith", nombre: "Máquina Smith", ej: [
    { n: "Sentadilla en Smith", s: "3 × 10-12", m: "Cuádriceps · glúteos", e: "Barra guiada", v: "assets/impulso-total/sentadilla-smith.mp4",
      t: "Ajusta la posición de los pies y baja con control. ⚠️ Mantén las rodillas alineadas con los pies." },
    { n: "Press militar en Smith", s: "3 × 8-10", m: "Hombros · tríceps", e: "Barra guiada · banca", v: "assets/maquinas/press-militar-smith.mp4",
      t: "Sentada con la espalda apoyada, baja la barra hasta la altura del mentón y empuja hacia arriba. ⚠️ No arquees la zona lumbar." },
    { n: "Press de banca en Smith", s: "3 × 8-10", m: "Pecho · tríceps · hombros", e: "Barra guiada · banca plana", vh: "assets/maquinas/hombre-press-banca-smith.mp4",
      t: "Espalda y pies firmes; baja la barra lento hasta la mitad del pecho y empuja hacia arriba sin trabar los codos. Al terminar, gira la barra para dejarla trabada en los ganchos antes de soltarla. ⚠️ No rebotes la barra en el pecho ni despegues la cadera del banco." } ] },
  { id: "extension-cuadriceps", nombre: "Extensión de cuádriceps", ej: [
    { n: "Extensión de cuádriceps", s: "3 × 12-15", m: "Cuádriceps", e: "Máquina", v: "assets/impulso-total/extension-cuadriceps.mp4",
      t: "Alinea la rodilla con el eje de la máquina; sube sin impulso y baja lentamente. ⚠️ No des golpes arriba." } ] },
  { id: "curl-femoral", nombre: "Curl femoral de pie", ej: [
    { n: "Curl femoral a una pierna", s: "3 × 10-12", m: "Isquiotibiales", e: "Máquina", v: "assets/impulso-total/curl-femoral-de-pie.mp4",
      t: "Apoya el torso en el soporte y fija la pelvis. Lleva la palanca hacia atrás y baja con control. ⚠️ No balancees la espalda." } ] },
  { id: "hip-thrust", nombre: "Hip thrust", ej: [
    { n: "Hip thrust", s: "4 × 12", m: "Glúteos", e: "Máquina de hip thrust", v: "assets/impulso-total/hip-thrust.mp4", vh: "assets/maquinas/hombre-hip-thrust.mp4",
      t: "Parte alta de la espalda en el respaldo y pies firmes. Eleva la pelvis hasta alinear tronco y muslos apretando glúteos. ⚠️ No arquees la zona lumbar ni empujes con la punta de los pies." } ] },
  { id: "abduccion", nombre: "Abducción de cadera", ej: [
    { n: "Abducción de cadera en máquina", s: "3 × 12-15", m: "Glúteo medio", e: "Máquina", v: "assets/impulso-total/abduccion-cadera-maquina.mp4",
      t: "Pelvis fija; abre las piernas contra la resistencia, aguanta un segundo y vuelve con control. ⚠️ No gires el tronco para mover el peso." } ] },
  { id: "abduccion-sentada", alias: ["aduccion"], nombre: "Abducción sentada", ej: [
    { n: "Abducción de cadera sentada", s: "3 × 12-15", m: "Glúteo medio", e: "Máquina n.º 3", v: "assets/maquinas/abduccion-sentada.mp4",
      t: "Espalda apoyada en el respaldo y manos en las manillas; con los cojines por fuera de las rodillas, abre las piernas, aguanta un segundo y cierra lento con control. ⚠️ No despegues la espalda ni uses impulso." } ] },
  { id: "pantorrilla-sentado", nombre: "Pantorrilla sentado", ej: [
    { n: "Pantorrilla sentado", s: "3 × 15", m: "Sóleo · pantorrillas", e: "Máquina", v: "assets/impulso-total/pantorrilla-sentado.mp4", vh: "assets/maquinas/hombre-pantorrilla-sentado.mp4",
      t: "Punta de los pies en la plataforma y el rodillo sobre los muslos. Suelta el seguro, sube los talones lo más alto posible y baja lento. ⚠️ No rebotes abajo." } ] },
  { id: "press-pecho", nombre: "Press de pecho", ej: [
    { n: "Press de pecho sentado", s: "3 × 10-12", m: "Pectorales · tríceps", e: "Máquina", v: "assets/impulso-total/press-pecho-sentado.mp4",
      t: "Espalda apoyada y muñecas alineadas; empuja sin bloquear los codos. ⚠️ No despegues la espalda del respaldo." } ] },
  { id: "pec-deck", nombre: "Aperturas pec deck", ej: [
    { n: "Aperturas en máquina", s: "3 × 10-12", m: "Pectorales", e: "Máquina pec deck", v: "assets/maquinas/aperturas-pec-deck.mp4",
      t: "Espalda apoyada y codos un poco doblados; junta los brazos al frente apretando el pecho y abre lento. ⚠️ No lleves los codos más atrás de los hombros." } ] },
  { id: "press-militar", nombre: "Press militar", ej: [
    { n: "Press militar en máquina", s: "3 × 8-10", m: "Hombros · tríceps", e: "Máquina", v: "assets/impulso-total/press-militar.mp4",
      t: "Espalda y pelvis apoyadas; sube sin encoger los hombros ni bloquear los codos. ⚠️ No arquees la zona lumbar." } ] },
  { id: "jalon", nombre: "Jalón al pecho", ej: [
    { n: "Jalón al pecho", s: "3 × 8-10", m: "Dorsales", e: "Máquina", v: "assets/impulso-total/jalon-al-pecho.mp4",
      t: "Lleva los agarres hacia el pecho y controla la subida. ⚠️ No tires con la zona lumbar ni te eches hacia atrás." } ] },
  { id: "jalon-cerrado", nombre: "Jalón agarre cerrado", ej: [
    { n: "Jalón agarre cerrado", s: "3 × 10-12", m: "Dorsales · bíceps", e: "Máquina · agarre cerrado", v: "assets/maquinas/jalon-cerrado-obelix.mp4",
      t: "Pecho arriba; lleva el agarre a la parte alta del pecho juntando los omóplatos y sube controlando. ⚠️ No te eches muy atrás ni tires con la zona lumbar." } ] },
  { id: "remo", nombre: "Remo sentado", ej: [
    { n: "Remo frontal", s: "3 × 10-12", m: "Espalda media", e: "Máquina", v: "assets/impulso-total/remo-frontal.mp4",
      t: "Lleva los agarres hacia ti con el pecho estable y junta los omóplatos. ⚠️ No uses impulso del tronco." } ] },
  { id: "remo-hammer", nombre: "Remo sentado Hammer", ej: [
    { n: "Remo sentado en máquina Hammer", s: "3 × 10-12", m: "Dorsales · espalda media", e: "Máquina Hammer n.º 22", vh: "assets/maquinas/hombre-remo-hammer.mp4",
      t: "Pecho apoyado en el cojín y espalda recta; tira de las manillas hacia la cintura juntando los omóplatos y vuelve lento. ⚠️ No despegues el pecho del cojín, no encojas los hombros ni tires con impulso." } ] },
  { id: "remo-t", nombre: "Remo en T", ej: [
    { n: "Remo en T con apoyo de pecho", s: "3 × 10-12", m: "Espalda media · dorsales", e: "Máquina con apoyo de pecho", v: "assets/maquinas/remo-maquina-25.mp4",
      t: "Pecho firme en el apoyo; tira llevando los codos atrás, junta los omóplatos y baja lento. ⚠️ No despegues el pecho del apoyo." } ] },
  { id: "polea", nombre: "Polea", ej: [
    { n: "Extensión de tríceps en polea", s: "3 × 12-15", m: "Tríceps", e: "Polea alta", v: "assets/impulso-total/extension-triceps-polea.mp4",
      t: "Codos pegados al cuerpo. ⚠️ No uses el tronco para mover la carga." },
    { n: "Curl de bíceps en polea baja", s: "3 × 12", m: "Bíceps", e: "Polea baja · barra", v: "assets/maquinas/curl-biceps-polea-baja.mp4",
      t: "Codos pegados al cuerpo; sube doblando solo los codos y baja lento. ⚠️ No balancees el tronco." },
    { n: "Face pull en polea", s: "3 × 12-15", m: "Hombro posterior", e: "Polea · cuerda", v: "assets/impulso-total/face-pull-polea.mp4",
      t: "Tira hacia la frente con los codos altos. ⚠️ No arquees la zona lumbar." },
    { n: "Crunch abdominal en polea", s: "3 × 12-15", m: "Abdominales", e: "Polea · barra corta · colchoneta", v: "assets/impulso-total/crunch-acostado-polea.mp4",
      t: "Acostada con los pies hacia la polea; sube acercando las costillas a la pelvis y baja lento. ⚠️ No tires del cuello ni de la barra con los brazos." },
    { n: "Patada de glúteo en polea", s: "3 × 12-15", m: "Glúteo mayor", e: "Polea baja · tobillera", v: "assets/impulso-total/patada-gluteo-polea.mp4",
      t: "Lleva la pierna hacia atrás desde la cadera apretando el glúteo y regresa despacio. ⚠️ No arquees la zona lumbar ni balancees el cuerpo." },
    { n: "Sentadilla búlgara en polea baja", s: "3 × 10 por pierna", m: "Glúteos · cuádriceps", e: "Polea baja · banca", v: "assets/maquinas/sentadilla-bulgara-polea.mp4",
      t: "Pie de atrás sobre la banca; baja la rodilla de atrás con control y sube con el pie de adelante. ⚠️ Rodilla de adelante alineada con el pie." },
    { n: "Sentadilla en polea con talones elevados", s: "3 × 10-12", m: "Cuádriceps", e: "Polea baja · cuñas", v: "assets/maquinas/sentadilla-polea-talones-elevados.mp4",
      t: "Talones sobre las cuñas; baja con el pecho erguido. ⚠️ Rodillas alineadas con los pies." },
    { n: "Step-up en polea", s: "3 × 10 por lado", m: "Glúteos · cuádriceps", e: "Polea baja · banca", v: "assets/impulso-total/step-up-polea.mp4",
      t: "Empuja con la pierna apoyada en la banca hasta estirarla y baja despacio. ⚠️ No te impulses con el pie del suelo." } ] }
];

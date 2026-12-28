export type PlatformId = 'windows' | 'linux'

export interface DownloadArtifact {
  id: string
  label: string
  fileName: string
  sizeLabel: string
  url: string
  sha256: string
  primary?: boolean
}

export interface PlatformRelease {
  id: PlatformId
  title: string
  subtitle: string
  requirements: string
  primaryDownload: DownloadArtifact
  secondaryDownload?: DownloadArtifact
  installCommand?: string
  installNote: string
}

export interface FeatureItem {
  id: string
  tag: string
  title: string
  description: string
  detailHeading: string
  detailCopy: string
  pipeline: readonly [string, string, string]
  metricLabel: string
  metricValue: string
}

export const RELEASE_VERSION = 'v1.0.0'

export const CREATOR_PROFILE = {
  name: 'Ivan Mejia',
  handle: 'ivandev23',
  githubUrl: 'https://github.com/ivandev23',
  avatarUrl: 'https://avatars.githubusercontent.com/u/157058001?v=4',
} as const

export const EXTERNAL_LINKS = {
  githubRepo: 'https://github.com/ivandev23/BlueEmulator',
  githubRelease: 'https://github.com/ivandev23/BlueEmulator/releases/tag/v1.0.0',
  docs: 'https://ivandev23.github.io/BlueEmulator/',
} as const

export const PLATFORM_RELEASES: Record<PlatformId, PlatformRelease> = {
  windows: {
    id: 'windows',
    title: 'Windows (64 bits)',
    subtitle: 'Instalador nativo .exe o edición portable en .zip',
    requirements: 'Windows 10 / 11 x64 · OpenGL 3.3 Core',
    primaryDownload: {
      id: 'win-setup',
      label: 'Descargar instalador .exe',
      fileName: 'BlueEmulator-1.0.0-win64-setup.exe',
      sizeLabel: '19.7 MB',
      url: 'https://github.com/ivandev23/BlueEmulator/releases/download/v1.0.0/BlueEmulator-1.0.0-win64-setup.exe',
      sha256: 'ac7259f07484dbc1873f6c867250a5a3d729efe17ea72e89a100aa36efd505f0',
      primary: true,
    },
    secondaryDownload: {
      id: 'win-portable',
      label: 'Edición portable .zip',
      fileName: 'BlueEmulator-1.0.0-win64-portable.zip',
      sizeLabel: '24.1 MB',
      url: 'https://github.com/ivandev23/BlueEmulator/releases/download/v1.0.0/BlueEmulator-1.0.0-win64-portable.zip',
      sha256: '763b5bb95c1bf0dfc9ee4809c6f11a543a989f4fa37294a4c5ebb910e347063f',
    },
    installNote:
      'Ejecuta el instalador para crear el acceso directo en el menú Inicio, o descomprime el ZIP portable en cualquier carpeta sin instalación.',
  },
  linux: {
    id: 'linux',
    title: 'Linux (amd64 .deb)',
    subtitle: 'Paquete oficial para Ubuntu, Debian y derivados',
    requirements: 'Ubuntu 22.04+ / Debian 12+ x86_64 · SDL2 + OpenGL',
    primaryDownload: {
      id: 'linux-deb',
      label: 'Descargar paquete .deb',
      fileName: 'blue-emulator_1.0.0_amd64.deb',
      sizeLabel: '20.9 MB',
      url: 'https://github.com/ivandev23/BlueEmulator/releases/download/v1.0.0/blue-emulator_1.0.0_amd64.deb',
      sha256: 'b051eb2ecff57f86d76c1b69d592f326fbfe49948ea748af3989b0d8853a80e7',
      primary: true,
    },
    installCommand: 'sudo apt install ./blue-emulator_1.0.0_amd64.deb',
    installNote:
      'Registra automáticamente el binario blue-emulator, la entrada de escritorio .desktop y el icono oficial en tu sistema.',
  },
}

export const RECOMMENDATION_FEATURES: readonly FeatureItem[] = [
  {
    id: 'library',
    tag: 'BIBLIOTECA',
    title: 'Lectura directa de ISO, CSO y CHD',
    description:
      'Extrae título, ID de disco, ICON0.PNG y fondos PIC1.PNG sin depender de internet.',
    detailHeading: 'Escaneo local ISO-9660 en milisegundos',
    detailCopy:
      'Al seleccionar tu carpeta o abrir un disco desde el explorador, BlueEmulator inspecciona la cabecera del UMD en disco local y construye tu biblioteca completa con carátulas reales sin scrapers externos.',
    pipeline: ['ISO / CSO / CHD', 'Parser PARAM.SFO', 'Carátula + PIC1'],
    metricLabel: 'Formatos soportados',
    metricValue: 'ISO · CSO · CHD',
  },
  {
    id: 'gamepad',
    tag: 'MANDO',
    title: 'Modo Galería automático con control',
    description:
      'Conecta tu mando y la interfaz cambia al instante a navegación por tarjetas y fichas.',
    detailHeading: 'Pensado para sillón o escritorio',
    detailCopy:
      'Al detectar un gamepad compatible, el lanzador conmuta hacia tarjetas uniformes de 180×260 organizadas en cuadrícula con scroll vertical, navegación fluida por filas con D-Pad o stick y panel de detalles desplegable.',
    pipeline: ['Mando USB / BT', 'Vista Galería', 'Lanzamiento directo'],
    metricLabel: 'Navegación',
    metricValue: 'D-Pad · Stick · Teclado',
  },
  {
    id: 'savestates',
    tag: 'RANURAS',
    title: 'Estados guardados ligeros (BEZ1)',
    description:
      'Ranuras independientes con miniatura integrada y compresión zlib para ahorrar espacio.',
    detailHeading: 'Formato comprimido BEZ1 por juego',
    detailCopy:
      'En lugar de guardar volcados sin comprimir de ~40 MB por ranura, BlueEmulator empaqueta el estado y la captura de vista previa con zlib para mantener copias compactas y carga instantánea desde el overlay.',
    pipeline: ['Estado PPSSPP', 'Compresión zlib', 'Archivo BEZ1 ligero'],
    metricLabel: 'Formato propio',
    metricValue: 'BEZ1 + Miniatura',
  },
  {
    id: 'polish',
    tag: 'INTERFAZ',
    title: 'Nieve sutil, audio de menú y cursor personalizable',
    description:
      'Estética en negro azulado #111318 y azul hielo #BFEAFF con opciones de rendimiento.',
    detailHeading: 'Personalización real desde ajustes',
    detailCopy:
      'Disfruta la transición tras la pantalla de carga con sonido de arranque, feedback sonoro único al pulsar botones y cursor vectorial de copo de nieve, o desactívalos en opciones cuando prefieras cursor del sistema y fondo estático.',
    pipeline: ['Splash 3s + Boot', 'Copos #BFEAFF', 'Opciones de rendimiento'],
    metricLabel: 'Paleta oficial',
    metricValue: '#111318 · #BFEAFF',
  },
  {
    id: 'video',
    tag: 'VIDEO',
    title: 'Motor PPSSPP + OpenGL 3.3 Core estable',
    description:
      'Ventana dedicada sin configuración externa y pantalla completa F11 libre de parpadeos.',
    detailHeading: 'Aislamiento limpio por ventana',
    detailCopy:
      'BlueEmulator integra el núcleo de PPSSPP directamente en C++17 con SDL2 y OpenGL 3.3 Core, ofreciendo conmutación limpia de pantalla completa tanto en Windows como en Linux y overlay de pausa rápido.',
    pipeline: ['Núcleo PPSSPP', 'OpenGL 3.3 Core', 'Fullscreen F11 estable'],
    metricLabel: 'Backend gráfico',
    metricValue: 'C++17 · SDL2 · GL 3.3',
  },
  {
    id: 'native',
    tag: 'NATIVO',
    title: 'Paquetes oficiales listos para instalar',
    description:
      'Distribuciones compiladas en .exe, .zip portable para Windows y .deb para Debian/Ubuntu.',
    detailHeading: 'Cero dependencias manuales',
    detailCopy:
      'Todo el entorno gráfico, fuentes y recursos van empacados dentro de cada artefacto de lanzamiento. Descarga el paquete de tu sistema, abre tu primer archivo de juego y empieza a jugar de inmediato.',
    pipeline: ['Release v1.0.0', 'Setup .exe / .deb', 'Listo para jugar'],
    metricLabel: 'Plataformas',
    metricValue: 'Win64 · Linux amd64',
  },
]

export function detectClientPlatform(): PlatformId {
  if (typeof navigator === 'undefined') {
    return 'windows'
  }
  const source = navigator.userAgent.toLowerCase()
  if (source.includes('linux') && !source.includes('android')) {
    return 'linux'
  }
  return 'windows'
}

const MIME_TYPE_MAP: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  bmp: 'image/bmp',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  tiff: 'image/tiff',
  tif: 'image/tiff',
  heic: 'image/heic',
  heif: 'image/heif',
  avif: 'image/avif',
  jxl: 'image/jxl',

  mp4: 'video/mp4',
  avi: 'video/x-msvideo',
  mov: 'video/quicktime',
  wmv: 'video/x-ms-wmv',
  flv: 'video/x-flv',
  webm: 'video/webm',
  mkv: 'video/x-matroska',
  m4v: 'video/x-m4v',
  '3gp': 'video/3gpp',
  ogv: 'video/ogg',
  mts: 'video/mp2t',
  m2ts: 'video/mp2t',

  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  aac: 'audio/aac',
  flac: 'audio/flac',
  m4a: 'audio/mp4',
  wma: 'audio/x-ms-wma',
  aiff: 'audio/aiff',
  aif: 'audio/aiff',
  opus: 'audio/opus',
  amr: 'audio/amr',

  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  rtf: 'application/rtf',
  txt: 'text/plain',
  odt: 'application/vnd.oasis.opendocument.text',
  ods: 'application/vnd.oasis.opendocument.spreadsheet',
  odp: 'application/vnd.oasis.opendocument.presentation',
  pages: 'application/x-iwork-pages-sffpages',
  numbers: 'application/x-iwork-numbers-sffnumbers',
  key: 'application/x-iwork-keynote-sffkey',
  xlsm: 'application/vnd.ms-excel.sheet.macroEnabled.12',
  xlsb: 'application/vnd.ms-excel.sheet.binary.macroEnabled.12',
  docm: 'application/vnd.ms-word.document.macroEnabled.12',
  pptm: 'application/vnd.ms-powerpoint.presentation.macroEnabled.12',
  potx: 'application/vnd.openxmlformats-officedocument.presentationml.template',
  ppsx: 'application/vnd.openxmlformats-officedocument.presentationml.slideshow',
  xps: 'application/vnd.ms-xpsdocument',

  js: 'application/javascript',
  ts: 'application/typescript',
  html: 'text/html',
  css: 'text/css',
  json: 'application/json',
  xml: 'application/xml',
  py: 'text/x-python',
  java: 'text/x-java-source',
  cpp: 'text/x-c++src',
  c: 'text/x-csrc',
  php: 'text/x-php',
  rb: 'text/x-ruby',
  go: 'text/x-go',
  rs: 'text/x-rust',
  swift: 'text/x-swift',
  kt: 'text/x-kotlin',
  scala: 'text/x-scala',
  dart: 'text/x-dart',
  vue: 'text/x-vue',
  jsx: 'text/x-jsx',
  tsx: 'text/x-tsx',
  sass: 'text/x-sass',
  scss: 'text/x-scss',
  less: 'text/x-less',
  styl: 'text/x-stylus',
  coffee: 'text/x-coffeescript',
  lua: 'text/x-lua',
  r: 'text/x-r',
  matlab: 'text/x-matlab',
  sql: 'text/x-sql',
  sh: 'text/x-sh',
  bat: 'text/x-bat',
  ps1: 'text/x-powershell',

  zip: 'application/zip',
  rar: 'application/vnd.rar',
  tar: 'application/x-tar',
  gz: 'application/gzip',
  '7z': 'application/x-7z-compressed',
  bz2: 'application/x-bzip2',
  xz: 'application/x-xz',
  lzma: 'application/x-lzma',
  cab: 'application/vnd.ms-cab-compressed',
  dmg: 'application/x-apple-diskimage',
  iso: 'application/x-iso9660-image',

  epub: 'application/epub+zip',
  mobi: 'application/x-mobipocket-ebook',
  azw: 'application/vnd.amazon.ebook',
  fb2: 'application/x-fictionbook+xml',

  csv: 'text/csv',
  md: 'text/markdown',
  yaml: 'text/yaml',
  yml: 'text/yaml',
  ini: 'text/plain',
  conf: 'text/plain',
  log: 'text/plain',
  plist: 'application/x-plist',
}

/** Resolve MIME type from filename extension, preferring an explicit non-generic browser MIME type. */
export function getMimeType(filename: string, browserType?: string): string {
  if (browserType && browserType !== 'application/octet-stream' && browserType !== '') {
    return browserType
  }
  const extension = filename.split('.').pop()?.toLowerCase()
  if (!extension) return 'application/octet-stream'
  return MIME_TYPE_MAP[extension] || 'application/octet-stream'
}

/** Resolve MIME type from a browser `File` (or `{ name, type }`) object. */
export function getMimeTypeFromFile(file: Pick<File, 'name' | 'type'>): string {
  return getMimeType(file.name, file.type)
}

export function isImage(filename: string): boolean {
  return getMimeType(filename).startsWith('image/')
}

export function isVideo(filename: string): boolean {
  return getMimeType(filename).startsWith('video/')
}

export function isAudio(filename: string): boolean {
  return getMimeType(filename).startsWith('audio/')
}

export function isDocument(filename: string): boolean {
  const mimeType = getMimeType(filename)
  return (
    mimeType.startsWith('application/')
    && (
      mimeType.includes('pdf')
      || mimeType.includes('word')
      || mimeType.includes('excel')
      || mimeType.includes('powerpoint')
      || mimeType.includes('rtf')
      || mimeType.includes('oasis')
      || mimeType.includes('iwork')
      || mimeType.includes('xps')
    )
  )
}

export function isText(filename: string): boolean {
  return getMimeType(filename).startsWith('text/')
}

export function isCode(filename: string): boolean {
  const mimeType = getMimeType(filename)
  return (
    mimeType.startsWith('text/x-')
    || mimeType === 'application/javascript'
    || mimeType === 'application/typescript'
  )
}

export function isArchive(filename: string): boolean {
  const mimeType = getMimeType(filename)
  return (
    mimeType.includes('zip')
    || mimeType.includes('rar')
    || mimeType.includes('tar')
    || mimeType.includes('gz')
    || mimeType.includes('7z')
    || mimeType.includes('bz2')
    || mimeType.includes('xz')
    || mimeType.includes('lzma')
    || mimeType.includes('cab')
    || mimeType.includes('dmg')
    || mimeType.includes('iso')
  )
}

export function isEbook(filename: string): boolean {
  const mimeType = getMimeType(filename)
  return (
    mimeType.includes('epub')
    || mimeType.includes('mobipocket')
    || mimeType.includes('amazon.ebook')
    || mimeType.includes('fictionbook')
  )
}

export type OnesFileCategory =
  | 'image'
  | 'video'
  | 'audio'
  | 'document'
  | 'ebook'
  | 'text'
  | 'code'
  | 'archive'
  | 'binary'

/** Categorize a file by filename extension. */
export function getFileCategory(filename: string): OnesFileCategory {
  if (isImage(filename)) return 'image'
  if (isVideo(filename)) return 'video'
  if (isAudio(filename)) return 'audio'
  if (isDocument(filename)) return 'document'
  if (isEbook(filename)) return 'ebook'
  if (isText(filename)) return 'text'
  if (isCode(filename)) return 'code'
  if (isArchive(filename)) return 'archive'
  return 'binary'
}

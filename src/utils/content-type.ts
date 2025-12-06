/**
 * Enum contendo os Content-Types (MIME Types) mais comuns
 * que uma API pode retornar no cabeçalho 'Content-Type'.
 */
export enum ContentType {
    // Tipos de dados estruturados
    /** Formato de troca de dados leve, padrão para APIs REST. */
    JSON = "application/json",
    /** Formato de troca de dados baseado em XML. */
    XML = "application/xml",
    /** Formato de requisição para formulários web. */
    FormUrlEncoded = "application/x-www-form-urlencoded",
    /** Binário: Usado para downloads genéricos ou dados que não se encaixam em tipos específicos. */
    OctetStream = "application/octet-stream",

    // Tipos de Texto e Documentos
    /** Texto simples, sem formatação (ideal para logs ou mensagens simples). */
    PlainText = "text/plain",
    /** Conteúdo HTML. */
    HTML = "text/html",
    /** Folhas de Estilo (CSS). */
    CSS = "text/css",
    /** JavaScript (JS). */
    JavaScript = "application/javascript",
    /** CSV (Comma Separated Values) - Planilhas. */
    CSV = "text/csv",

    // Tipos de Imagem
    /** Imagem JPEG. */
    JPEG = "image/jpeg",
    /** Imagem PNG. */
    PNG = "image/png",
    /** Imagem GIF. */
    GIF = "image/gif",
    /** Imagem SVG. */
    SVG = "image/svg+xml",

    // Tipos de Arquivo Comprimido
    /** Arquivo ZIP (comprimido). */
    ZIP = "application/zip",
    /** Arquivo PDF (Documento Portátil). */
    PDF = "application/pdf",
}
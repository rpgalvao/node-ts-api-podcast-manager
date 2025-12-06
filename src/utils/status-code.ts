
export enum StatusCode {
    // --- 1xx: Informativo ---
    /** O servidor recebeu os cabeçalhos da requisição e o cliente deve continuar a enviar o corpo. */
    Continue = 100,
    /** O servidor está trocando de protocolo (ex: de HTTP/1.1 para WebSockets). */
    SwitchingProtocols = 101,

    // --- 2xx: Sucesso ---
    /** OK: A requisição foi bem-sucedida (o padrão para GET). */
    OK = 200,
    /** Created: A requisição foi bem-sucedida e um novo recurso foi criado (o padrão para POST). */
    Created = 201,
    /** Accepted: A requisição foi aceita para processamento, mas o processamento ainda não foi concluído. */
    Accepted = 202,
    /** NoContent: A requisição foi bem-sucedida, mas não há conteúdo para retornar (o padrão para DELETE ou PUT sem corpo de resposta). */
    NoContent = 204,
    /** PartialContent: O servidor está entregando apenas parte do recurso devido a um cabeçalho Range. */
    PartialContent = 206,

    // --- 3xx: Redirecionamento ---
    /** MultipleChoices: O recurso solicitado tem várias representações. */
    MultipleChoices = 300,
    /** MovedPermanently: O recurso foi movido permanentemente para um novo URI. */
    MovedPermanently = 301,
    /** Found: O recurso está temporariamente em um URI diferente. */
    Found = 302,
    /** NotModified: O recurso não foi modificado desde a última requisição (uso de cache). */
    NotModified = 304,
    /** TemporaryRedirect: O recurso está temporariamente em um URI diferente (mantém o método HTTP original). */
    TemporaryRedirect = 307,
    /** PermanentRedirect: O recurso foi permanentemente movido para um novo URI (mantém o método HTTP original). */
    PermanentRedirect = 308,

    // --- 4xx: Erro do Cliente ---
    /** BadRequest: A requisição não pôde ser entendida pelo servidor devido à sintaxe malformada. */
    BadRequest = 400,
    /** Unauthorized: A requisição exige autenticação (ex: token faltando ou inválido). */
    Unauthorized = 401,
    /** Forbidden: O servidor entendeu a requisição, mas se recusa a autorizá-la (permissões negadas). */
    Forbidden = 403,
    /** NotFound: O recurso solicitado não foi encontrado no servidor. */
    NotFound = 404,
    /** MethodNotAllowed: O método HTTP usado não é suportado pelo recurso. */
    MethodNotAllowed = 405,
    /** Conflict: A requisição não pôde ser completada devido a um conflito com o estado atual do recurso (ex: edição simultânea). */
    Conflict = 409,
    /** Gone: O recurso não está mais disponível e não voltará. */
    Gone = 410,
    /** PreconditionFailed: Uma ou mais condições dadas no cabeçalho da requisição foram avaliadas como falsas. */
    PreconditionFailed = 412,
    /** UnsupportedMediaType: O formato de mídia (Content-Type) da entidade da requisição não é suportado. */
    UnsupportedMediaType = 415,
    /** TooManyRequests: O usuário enviou muitas requisições em um determinado período de tempo (Rate Limiting). */
    TooManyRequests = 429,

    // --- 5xx: Erro do Servidor ---
    /** InternalServerError: Uma condição inesperada impediu o servidor de completar a requisição (erro genérico). */
    InternalServerError = 500,
    /** NotImplemented: O servidor não suporta a funcionalidade necessária para completar a requisição. */
    NotImplemented = 501,
    /** BadGateway: O servidor agiu como um gateway e recebeu uma resposta inválida do servidor upstream. */
    BadGateway = 502,
    /** ServiceUnavailable: O servidor está temporariamente sobrecarregado ou em manutenção. */
    ServiceUnavailable = 503,
    /** GatewayTimeout: O servidor agiu como um gateway e não recebeu uma resposta dentro do tempo limite do servidor upstream. */
    GatewayTimeout = 504,
}
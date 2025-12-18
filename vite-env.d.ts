interface ViteTypeOptions {
    // Добавив эту строку, вы можете сделать тип ImportMetaEnv строгим,
    // чтобы запретить неизвестные ключи.
    // strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
    readonly APP_API_URL: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
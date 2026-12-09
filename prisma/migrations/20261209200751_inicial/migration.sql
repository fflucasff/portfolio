-- CreateTable
CREATE TABLE `admin_user` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `senhaHash` TEXT NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `ultimoLogin` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `admin_user_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `admin_session` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `tokenHash` VARCHAR(64) NOT NULL,
    `expiraEm` DATETIME(3) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `ip` VARCHAR(64) NULL,
    `userAgent` VARCHAR(255) NULL,

    UNIQUE INDEX `admin_session_tokenHash_key`(`tokenHash`),
    INDEX `admin_session_userId_idx`(`userId`),
    INDEX `admin_session_expiraEm_idx`(`expiraEm`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `audit_log` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `acao` VARCHAR(64) NOT NULL,
    `entidade` VARCHAR(64) NOT NULL,
    `entidadeId` VARCHAR(64) NULL,
    `detalhe` TEXT NULL,
    `ip` VARCHAR(64) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `audit_log_criadoEm_idx`(`criadoEm`),
    INDEX `audit_log_entidade_entidadeId_idx`(`entidade`, `entidadeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lead` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(160) NOT NULL,
    `email` VARCHAR(190) NOT NULL,
    `whatsapp` VARCHAR(40) NOT NULL,
    `preferencia` VARCHAR(20) NOT NULL,
    `empresa` VARCHAR(160) NULL,
    `segmento` VARCHAR(120) NULL,
    `siteAtual` VARCHAR(255) NULL,
    `servico` VARCHAR(60) NOT NULL,
    `descricao` TEXT NOT NULL,
    `objetivos` TEXT NULL,
    `funcionalidades` TEXT NULL,
    `orcamento` VARCHAR(60) NULL,
    `prazo` VARCHAR(60) NULL,
    `urgencia` VARCHAR(40) NULL,
    `status` ENUM('novo', 'contato', 'qualificado', 'proposta', 'negociacao', 'fechado', 'perdido') NOT NULL DEFAULT 'novo',
    `origemUrl` VARCHAR(500) NULL,
    `referrer` VARCHAR(500) NULL,
    `utmSource` VARCHAR(120) NULL,
    `utmMedium` VARCHAR(120) NULL,
    `utmCampaign` VARCHAR(120) NULL,
    `utmTerm` VARCHAR(120) NULL,
    `utmContent` VARCHAR(120) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `lead_status_idx`(`status`),
    INDEX `lead_criadoEm_idx`(`criadoEm`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lead_note` (
    `id` VARCHAR(191) NOT NULL,
    `leadId` VARCHAR(191) NOT NULL,
    `autorId` VARCHAR(191) NULL,
    `texto` TEXT NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `lead_note_leadId_idx`(`leadId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `project` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(120) NOT NULL,
    `nome` VARCHAR(160) NOT NULL,
    `cliente` VARCHAR(160) NULL,
    `segmento` VARCHAR(120) NOT NULL,
    `categoria` VARCHAR(120) NOT NULL,
    `natureza` ENUM('comercial', 'autoral', 'academico', 'conceitual', 'confidencial', 'saas') NOT NULL DEFAULT 'comercial',
    `status` ENUM('rascunho', 'publicado', 'arquivado') NOT NULL DEFAULT 'rascunho',
    `ano` VARCHAR(9) NOT NULL,
    `destaque` BOOLEAN NOT NULL DEFAULT false,
    `ordem` INTEGER NOT NULL DEFAULT 100,
    `resumo` VARCHAR(400) NOT NULL,
    `descricao` TEXT NULL,
    `contexto` TEXT NULL,
    `participacao` TEXT NULL,
    `problema` TEXT NULL,
    `solucao` TEXT NULL,
    `decisao` TEXT NULL,
    `resultado` TEXT NULL,
    `funcionalidades` JSON NULL,
    `tecnologias` JSON NULL,
    `url` VARCHAR(400) NULL,
    `demoUrl` VARCHAR(400) NULL,
    `repoUrl` VARCHAR(400) NULL,
    `capa` VARCHAR(400) NOT NULL,
    `capaAlt` VARCHAR(300) NOT NULL,
    `layout` VARCHAR(40) NOT NULL DEFAULT 'browser-window',
    `corDestaque` VARCHAR(16) NULL,
    `seoTitle` VARCHAR(200) NULL,
    `seoDescription` VARCHAR(300) NULL,
    `ogImage` VARCHAR(400) NULL,
    `publicadoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `project_slug_key`(`slug`),
    INDEX `project_status_destaque_ordem_idx`(`status`, `destaque`, `ordem`),
    INDEX `project_natureza_idx`(`natureza`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `project_media` (
    `id` VARCHAR(191) NOT NULL,
    `projectId` VARCHAR(191) NOT NULL,
    `url` VARCHAR(400) NOT NULL,
    `alt` VARCHAR(300) NOT NULL,
    `caption` VARCHAR(300) NULL,
    `kind` VARCHAR(20) NOT NULL DEFAULT 'galeria',
    `largura` INTEGER NULL,
    `altura` INTEGER NULL,
    `ordem` INTEGER NOT NULL DEFAULT 0,

    INDEX `project_media_projectId_ordem_idx`(`projectId`, `ordem`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `product` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(120) NOT NULL,
    `nome` VARCHAR(160) NOT NULL,
    `tagline` VARCHAR(300) NOT NULL,
    `descricao` TEXT NOT NULL,
    `problema` TEXT NOT NULL,
    `publico` VARCHAR(300) NOT NULL,
    `estagio` VARCHAR(30) NOT NULL DEFAULT 'conceito',
    `url` VARCHAR(400) NULL,
    `capa` VARCHAR(400) NULL,
    `capaAlt` VARCHAR(300) NULL,
    `tecnologias` JSON NULL,
    `ordem` INTEGER NOT NULL DEFAULT 100,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `product_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `article_category` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(120) NOT NULL,
    `nome` VARCHAR(120) NOT NULL,

    UNIQUE INDEX `article_category_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `article` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(160) NOT NULL,
    `titulo` VARCHAR(220) NOT NULL,
    `resumo` VARCHAR(400) NOT NULL,
    `conteudo` LONGTEXT NOT NULL,
    `capa` VARCHAR(400) NULL,
    `capaAlt` VARCHAR(300) NULL,
    `categoriaId` VARCHAR(191) NULL,
    `tags` JSON NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `seoTitle` VARCHAR(200) NULL,
    `seoDescription` VARCHAR(300) NULL,
    `publicadoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `article_slug_key`(`slug`),
    INDEX `article_publicado_publicadoEm_idx`(`publicado`, `publicadoEm`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `site_setting` (
    `chave` VARCHAR(80) NOT NULL,
    `valor` TEXT NOT NULL,
    `atualizadoEm` DATETIME(3) NOT NULL,

    PRIMARY KEY (`chave`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `stat_item` (
    `id` VARCHAR(191) NOT NULL,
    `chave` VARCHAR(60) NOT NULL,
    `prefixo` VARCHAR(16) NULL,
    `valor` VARCHAR(40) NOT NULL,
    `sufixo` VARCHAR(24) NULL,
    `titulo` VARCHAR(120) NOT NULL,
    `descricao` VARCHAR(400) NOT NULL,
    `ordem` INTEGER NOT NULL DEFAULT 100,
    `visivel` BOOLEAN NOT NULL DEFAULT true,
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `stat_item_chave_key`(`chave`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `media_asset` (
    `id` VARCHAR(191) NOT NULL,
    `url` VARCHAR(400) NOT NULL,
    `nomeArquivo` VARCHAR(255) NOT NULL,
    `mime` VARCHAR(80) NOT NULL,
    `tamanho` INTEGER NOT NULL,
    `largura` INTEGER NULL,
    `altura` INTEGER NULL,
    `alt` VARCHAR(300) NULL,
    `legenda` VARCHAR(300) NULL,
    `pasta` VARCHAR(120) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `media_asset_url_key`(`url`),
    INDEX `media_asset_pasta_idx`(`pasta`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `admin_session` ADD CONSTRAINT `admin_session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `admin_user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `audit_log` ADD CONSTRAINT `audit_log_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `admin_user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `lead_note` ADD CONSTRAINT `lead_note_leadId_fkey` FOREIGN KEY (`leadId`) REFERENCES `lead`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `lead_note` ADD CONSTRAINT `lead_note_autorId_fkey` FOREIGN KEY (`autorId`) REFERENCES `admin_user`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `project_media` ADD CONSTRAINT `project_media_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `project`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `article` ADD CONSTRAINT `article_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `article_category`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

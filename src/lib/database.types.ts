export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      acessos: {
        Row: {
          concedido_em: string
          id: string
          pedido_id: string | null
          produto_id: string
          user_id: string
        }
        Insert: {
          concedido_em?: string
          id?: string
          pedido_id?: string | null
          produto_id: string
          user_id: string
        }
        Update: {
          concedido_em?: string
          id?: string
          pedido_id?: string | null
          produto_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acessos_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acessos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_codigos_recuperacao: {
        Row: {
          codigo_hash: string
          criado_em: string
          id: string
          usado_em: string | null
        }
        Insert: {
          codigo_hash: string
          criado_em?: string
          id?: string
          usado_em?: string | null
        }
        Update: {
          codigo_hash?: string
          criado_em?: string
          id?: string
          usado_em?: string | null
        }
        Relationships: []
      }
      admin_config: {
        Row: {
          id: boolean
          sessoes_validas_desde: string
          vendas_pausadas: boolean
          vendas_pausadas_em: string | null
          vendas_pausadas_motivo: string | null
          vigia_falhas_seguidas: number
          vigia_saldo_disponivel: number | null
          vigia_ultima_loja: string | null
          vigia_ultimo_alerta_em: string | null
          vigia_ultimo_ok: string | null
        }
        Insert: {
          id?: boolean
          sessoes_validas_desde?: string
          vendas_pausadas?: boolean
          vendas_pausadas_em?: string | null
          vendas_pausadas_motivo?: string | null
          vigia_falhas_seguidas?: number
          vigia_saldo_disponivel?: number | null
          vigia_ultima_loja?: string | null
          vigia_ultimo_alerta_em?: string | null
          vigia_ultimo_ok?: string | null
        }
        Update: {
          id?: boolean
          sessoes_validas_desde?: string
          vendas_pausadas?: boolean
          vendas_pausadas_em?: string | null
          vendas_pausadas_motivo?: string | null
          vigia_falhas_seguidas?: number
          vigia_saldo_disponivel?: number | null
          vigia_ultima_loja?: string | null
          vigia_ultimo_alerta_em?: string | null
          vigia_ultimo_ok?: string | null
        }
        Relationships: []
      }
      admin_desafios: {
        Row: {
          desafio: string
          expira_em: string
          id: string
          tipo: string
        }
        Insert: {
          desafio: string
          expira_em: string
          id?: string
          tipo: string
        }
        Update: {
          desafio?: string
          expira_em?: string
          id?: string
          tipo?: string
        }
        Relationships: []
      }
      admin_passkeys: {
        Row: {
          counter: number
          credential_id: string
          criado_em: string
          id: string
          nome: string
          public_key: string
          sincronizada: boolean
          tipo_dispositivo: string | null
          transports: string[]
          ultimo_uso_em: string | null
        }
        Insert: {
          counter?: number
          credential_id: string
          criado_em?: string
          id?: string
          nome: string
          public_key: string
          sincronizada?: boolean
          tipo_dispositivo?: string | null
          transports?: string[]
          ultimo_uso_em?: string | null
        }
        Update: {
          counter?: number
          credential_id?: string
          criado_em?: string
          id?: string
          nome?: string
          public_key?: string
          sincronizada?: boolean
          tipo_dispositivo?: string | null
          transports?: string[]
          ultimo_uso_em?: string | null
        }
        Relationships: []
      }
      admin_recuperacoes: {
        Row: {
          cancelado_em: string | null
          criado_em: string
          expira_em: string
          id: string
          liberar_em: string
          token_hash: string
          usado_em: string | null
        }
        Insert: {
          cancelado_em?: string | null
          criado_em?: string
          expira_em: string
          id?: string
          liberar_em: string
          token_hash: string
          usado_em?: string | null
        }
        Update: {
          cancelado_em?: string | null
          criado_em?: string
          expira_em?: string
          id?: string
          liberar_em?: string
          token_hash?: string
          usado_em?: string | null
        }
        Relationships: []
      }
      apostila_capitulos: {
        Row: {
          apostila_id: string
          criado_em: string
          html: string
          id: string
          numero: number
          secoes: Json
          titulo: string
        }
        Insert: {
          apostila_id: string
          criado_em?: string
          html: string
          id?: string
          numero: number
          secoes?: Json
          titulo: string
        }
        Update: {
          apostila_id?: string
          criado_em?: string
          html?: string
          id?: string
          numero?: number
          secoes?: Json
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "apostila_capitulos_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas"
            referencedColumns: ["id"]
          },
        ]
      }
      apostilas: {
        Row: {
          atualizado_em: string
          banca: string | null
          capa_path: string | null
          cargo: string
          categoria: string
          cidade: string | null
          criado_em: string
          data_prova: string | null
          descricao: string | null
          destaque: boolean
          facebook_post_id: string | null
          facebook_postado_em: string | null
          id: string
          imagens: string[]
          inscricoes_ate: string | null
          ordem: number
          orgao: string
          paginas: number | null
          preco_original_centavos: number | null
          produto_id: string
          questoes: number | null
          salario: string | null
          selos: string[]
          simulados: number | null
          tem_redacao: boolean
          redacao_nota_max: number | null
          slug: string
          status: string
          titulo: string
          uf: string
          vagas: string | null
        }
        Insert: {
          atualizado_em?: string
          banca?: string | null
          capa_path?: string | null
          cargo: string
          categoria?: string
          cidade?: string | null
          criado_em?: string
          data_prova?: string | null
          descricao?: string | null
          destaque?: boolean
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          id?: string
          imagens?: string[]
          inscricoes_ate?: string | null
          ordem?: number
          orgao: string
          paginas?: number | null
          preco_original_centavos?: number | null
          produto_id: string
          questoes?: number | null
          salario?: string | null
          selos?: string[]
          simulados?: number | null
          tem_redacao?: boolean
          redacao_nota_max?: number | null
          slug: string
          status?: string
          titulo: string
          uf: string
          vagas?: string | null
        }
        Update: {
          atualizado_em?: string
          banca?: string | null
          capa_path?: string | null
          cargo?: string
          categoria?: string
          cidade?: string | null
          criado_em?: string
          data_prova?: string | null
          descricao?: string | null
          destaque?: boolean
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          id?: string
          imagens?: string[]
          inscricoes_ate?: string | null
          ordem?: number
          orgao?: string
          paginas?: number | null
          preco_original_centavos?: number | null
          produto_id?: string
          questoes?: number | null
          salario?: string | null
          selos?: string[]
          simulados?: number | null
          tem_redacao?: boolean
          redacao_nota_max?: number | null
          slug?: string
          status?: string
          titulo?: string
          uf?: string
          vagas?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apostilas_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: true
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      aula_materiais: {
        Row: {
          aula_id: string
          criado_em: string
          id: string
          titulo: string
          url: string
        }
        Insert: {
          aula_id: string
          criado_em?: string
          id?: string
          titulo: string
          url: string
        }
        Update: {
          aula_id?: string
          criado_em?: string
          id?: string
          titulo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "aula_materiais_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      aula_quiz: {
        Row: {
          alternativas: Json
          aula_id: string
          comentario: string | null
          enunciado: string
          gabarito: string
          id: string
          ordem: number
        }
        Insert: {
          alternativas: Json
          aula_id: string
          comentario?: string | null
          enunciado: string
          gabarito: string
          id?: string
          ordem?: number
        }
        Update: {
          alternativas?: Json
          aula_id?: string
          comentario?: string | null
          enunciado?: string
          gabarito?: string
          id?: string
          ordem?: number
        }
        Relationships: [
          {
            foreignKeyName: "aula_quiz_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      aulas: {
        Row: {
          atividade: string | null
          carga_min: number
          conteudo: Json | null
          curso_id: string
          descricao: string | null
          duracao_video_min: number | null
          id: string
          modulo_id: string
          objetivo: string | null
          ordem: number
          resumo: string | null
          titulo: string
          youtube_id: string | null
        }
        Insert: {
          atividade?: string | null
          carga_min?: number
          conteudo?: Json | null
          curso_id: string
          descricao?: string | null
          duracao_video_min?: number | null
          id?: string
          modulo_id: string
          objetivo?: string | null
          ordem: number
          resumo?: string | null
          titulo: string
          youtube_id?: string | null
        }
        Update: {
          atividade?: string | null
          carga_min?: number
          conteudo?: Json | null
          curso_id?: string
          descricao?: string | null
          duracao_video_min?: number | null
          id?: string
          modulo_id?: string
          objetivo?: string | null
          ordem?: number
          resumo?: string | null
          titulo?: string
          youtube_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "aulas_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aulas_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
        ]
      }
      bancas: {
        Row: {
          criado_em: string
          id: string
          nome: string
          slug: string
        }
        Insert: {
          criado_em?: string
          id?: string
          nome: string
          slug: string
        }
        Update: {
          criado_em?: string
          id?: string
          nome?: string
          slug?: string
        }
        Relationships: []
      }
      cargo_disciplinas: {
        Row: {
          cargo_id: string
          conteudo_programatico: string | null
          disciplina_id: string
          id: string
          numero_questoes: number
        }
        Insert: {
          cargo_id: string
          conteudo_programatico?: string | null
          disciplina_id: string
          id?: string
          numero_questoes: number
        }
        Update: {
          cargo_id?: string
          conteudo_programatico?: string | null
          disciplina_id?: string
          id?: string
          numero_questoes?: number
        }
        Relationships: [
          {
            foreignKeyName: "cargo_disciplinas_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargo_disciplinas_disciplina_id_fkey"
            columns: ["disciplina_id"]
            isOneToOne: false
            referencedRelation: "disciplinas"
            referencedColumns: ["id"]
          },
        ]
      }
      cargos: {
        Row: {
          codigo: string | null
          concurso_id: string
          criado_em: string
          edital_numero: string | null
          id: string
          nome: string
          quadro: string | null
          vagas: number | null
        }
        Insert: {
          codigo?: string | null
          concurso_id: string
          criado_em?: string
          edital_numero?: string | null
          id?: string
          nome: string
          quadro?: string | null
          vagas?: number | null
        }
        Update: {
          codigo?: string | null
          concurso_id?: string
          criado_em?: string
          edital_numero?: string | null
          id?: string
          nome?: string
          quadro?: string | null
          vagas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cargos_concurso_id_fkey"
            columns: ["concurso_id"]
            isOneToOne: false
            referencedRelation: "concursos"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados: {
        Row: {
          assinado_aluno_em: string
          assinado_instituicao_em: string
          hash_conferencia: string | null
          data_inicio: string | null
          data_conclusao: string | null
          carga_horaria_horas: number
          codigo: string
          cpf: string | null
          doc_numero: string | null
          doc_tipo: string | null
          pais: string
          curso_id: string
          emitido_em: string
          forma: string
          id: string
          nome_completo: string
          user_id: string
        }
        Insert: {
          assinado_aluno_em?: string
          assinado_instituicao_em?: string
          hash_conferencia?: string | null
          data_inicio?: string | null
          data_conclusao?: string | null
          carga_horaria_horas: number
          codigo: string
          cpf?: string | null
          doc_numero?: string | null
          doc_tipo?: string | null
          pais?: string
          curso_id: string
          emitido_em?: string
          forma: string
          id?: string
          nome_completo: string
          user_id: string
        }
        Update: {
          assinado_aluno_em?: string
          assinado_instituicao_em?: string
          hash_conferencia?: string | null
          data_inicio?: string | null
          data_conclusao?: string | null
          carga_horaria_horas?: number
          codigo?: string
          cpf?: string | null
          doc_numero?: string | null
          doc_tipo?: string | null
          pais?: string
          curso_id?: string
          emitido_em?: string
          forma?: string
          id?: string
          nome_completo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificados_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      certificados_envio: {
        Row: {
          bairro: string
          cep: string
          certificado_id: string
          cidade: string
          codigo_rastreio: string | null
          complemento: string | null
          criado_em: string
          enviado_em: string | null
          id: string
          logradouro: string
          numero: string
          status: string
          telefone: string
          uf: string
          user_id: string
        }
        Insert: {
          bairro: string
          cep: string
          certificado_id: string
          cidade: string
          codigo_rastreio?: string | null
          complemento?: string | null
          criado_em?: string
          enviado_em?: string | null
          id?: string
          logradouro: string
          numero: string
          status?: string
          telefone: string
          uf: string
          user_id: string
        }
        Update: {
          bairro?: string
          cep?: string
          certificado_id?: string
          cidade?: string
          codigo_rastreio?: string | null
          complemento?: string | null
          criado_em?: string
          enviado_em?: string | null
          id?: string
          logradouro?: string
          numero?: string
          status?: string
          telefone?: string
          uf?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificados_envio_certificado_id_fkey"
            columns: ["certificado_id"]
            isOneToOne: true
            referencedRelation: "certificados"
            referencedColumns: ["id"]
          },
        ]
      }
      combo_videoaulas: {
        Row: {
          combo_slug: string
          criado_em: string
          id: string
          liberada: boolean
          materia: string
          ordem: number
          titulo: string
          video_url: string | null
        }
        Insert: {
          combo_slug: string
          criado_em?: string
          id?: string
          liberada?: boolean
          materia: string
          ordem: number
          titulo: string
          video_url?: string | null
        }
        Update: {
          combo_slug?: string
          criado_em?: string
          id?: string
          liberada?: boolean
          materia?: string
          ordem?: number
          titulo?: string
          video_url?: string | null
        }
        Relationships: []
      }
      comprovantes_cadunico: {
        Row: {
          analisado_em: string | null
          curso_id: string | null
          enviado_em: string
          id: string
          motivo_recusa: string | null
          nome_arquivo: string | null
          observacao: string | null
          status: string
          storage_path: string | null
          user_id: string
        }
        Insert: {
          analisado_em?: string | null
          curso_id?: string | null
          enviado_em?: string
          id?: string
          motivo_recusa?: string | null
          nome_arquivo?: string | null
          observacao?: string | null
          status?: string
          storage_path?: string | null
          user_id: string
        }
        Update: {
          analisado_em?: string | null
          curso_id?: string | null
          enviado_em?: string
          id?: string
          motivo_recusa?: string | null
          nome_arquivo?: string | null
          observacao?: string | null
          status?: string
          storage_path?: string | null
          user_id?: string
        }
        Relationships: []
      }
      concursos: {
        Row: {
          ano: number | null
          ativo: boolean
          banca_id: string
          criado_em: string
          descricao: string | null
          edital_numero: string | null
          id: string
          imagem_url: string | null
          nome: string
          orgao: string | null
          slug: string
        }
        Insert: {
          ano?: number | null
          ativo?: boolean
          banca_id: string
          criado_em?: string
          descricao?: string | null
          edital_numero?: string | null
          id?: string
          imagem_url?: string | null
          nome: string
          orgao?: string | null
          slug: string
        }
        Update: {
          ano?: number | null
          ativo?: boolean
          banca_id?: string
          criado_em?: string
          descricao?: string | null
          edital_numero?: string | null
          id?: string
          imagem_url?: string | null
          nome?: string
          orgao?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "concursos_banca_id_fkey"
            columns: ["banca_id"]
            isOneToOne: false
            referencedRelation: "bancas"
            referencedColumns: ["id"]
          },
        ]
      }
      creditos_movimentos: {
        Row: {
          criado_em: string
          delta: number
          id: string
          motivo: string
          produto_id: string
          ref: string
          user_id: string
        }
        Insert: {
          criado_em?: string
          delta: number
          id?: string
          motivo: string
          produto_id: string
          ref?: string
          user_id: string
        }
        Update: {
          criado_em?: string
          delta?: number
          id?: string
          motivo?: string
          produto_id?: string
          ref?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "creditos_movimentos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      cronograma_progresso: {
        Row: {
          concluido_em: string
          id: string
          topico_id: string
          user_id: string
        }
        Insert: {
          concluido_em?: string
          id?: string
          topico_id: string
          user_id: string
        }
        Update: {
          concluido_em?: string
          id?: string
          topico_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cronograma_progresso_topico_id_fkey"
            columns: ["topico_id"]
            isOneToOne: false
            referencedRelation: "cronograma_topicos"
            referencedColumns: ["id"]
          },
        ]
      }
      cronograma_topicos: {
        Row: {
          cargo_id: string
          criado_em: string
          disciplina_id: string
          id: string
          minutos_estimados: number
          ordem: number
          titulo: string
        }
        Insert: {
          cargo_id: string
          criado_em?: string
          disciplina_id: string
          id?: string
          minutos_estimados?: number
          ordem: number
          titulo: string
        }
        Update: {
          cargo_id?: string
          criado_em?: string
          disciplina_id?: string
          id?: string
          minutos_estimados?: number
          ordem?: number
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "cronograma_topicos_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cronograma_topicos_disciplina_id_fkey"
            columns: ["disciplina_id"]
            isOneToOne: false
            referencedRelation: "disciplinas"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculo_downloads: {
        Row: {
          criado_em: string
          curriculo_id: string | null
          id: number
          pedido_id: string | null
          primeiro: boolean
          user_id: string | null
        }
        Insert: {
          criado_em?: string
          curriculo_id?: string | null
          id?: never
          pedido_id?: string | null
          primeiro?: boolean
          user_id?: string | null
        }
        Update: {
          criado_em?: string
          curriculo_id?: string | null
          id?: never
          pedido_id?: string | null
          primeiro?: boolean
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "curriculo_downloads_curriculo_id_fkey"
            columns: ["curriculo_id"]
            isOneToOne: false
            referencedRelation: "curriculos"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculos: {
        Row: {
          aceite_marketing: boolean
          aceite_marketing_em: string | null
          area: string | null
          atualizado_em: string
          cidade: string | null
          criado_em: string
          dados: Json
          escolaridade: string | null
          id: string
          modelo: string
          perfil: string
          uf: string | null
          ultimo_acesso_em: string
          user_id: string
          whatsapp: string | null
        }
        Insert: {
          aceite_marketing?: boolean
          aceite_marketing_em?: string | null
          area?: string | null
          atualizado_em?: string
          cidade?: string | null
          criado_em?: string
          dados: Json
          escolaridade?: string | null
          id?: string
          modelo: string
          perfil: string
          uf?: string | null
          ultimo_acesso_em?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          aceite_marketing?: boolean
          aceite_marketing_em?: string | null
          area?: string | null
          atualizado_em?: string
          cidade?: string | null
          criado_em?: string
          dados?: Json
          escolaridade?: string | null
          id?: string
          modelo?: string
          perfil?: string
          uf?: string | null
          ultimo_acesso_em?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      cursos: {
        Row: {
          ativo: boolean
          atualizado_em: string
          carga_horaria_horas: number
          certificado_gratuito: boolean
          certificado_por_etapas: boolean
          profissionalizante: boolean
          tempo_min_aula_pct: number | null
          minutos_dia_max: number | null
          dias_minimos_prova: number | null
          categoria: string | null
          criado_em: string
          descricao: string | null
          id: string
          nome: string
          nota_minima: number
          ordem_obrigatoria: boolean
          permite_isencao_cadunico: boolean
          quiz_num_questoes: number
          slug: string
          subtitulo: string | null
        }
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          carga_horaria_horas: number
          categoria?: string | null
          criado_em?: string
          descricao?: string | null
          id?: string
          nome: string
          nota_minima?: number
          ordem_obrigatoria?: boolean
          permite_isencao_cadunico?: boolean
          quiz_num_questoes?: number
          slug: string
          subtitulo?: string | null
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          carga_horaria_horas?: number
          certificado_gratuito?: boolean
          certificado_por_etapas?: boolean
          profissionalizante?: boolean
          tempo_min_aula_pct?: number | null
          minutos_dia_max?: number | null
          dias_minimos_prova?: number | null
          categoria?: string | null
          criado_em?: string
          descricao?: string | null
          id?: string
          nome?: string
          nota_minima?: number
          ordem_obrigatoria?: boolean
          permite_isencao_cadunico?: boolean
          quiz_num_questoes?: number
          slug?: string
          subtitulo?: string | null
        }
        Relationships: []
      }
      disciplinas: {
        Row: {
          id: string
          nome: string
          slug: string
        }
        Insert: {
          id?: string
          nome: string
          slug: string
        }
        Update: {
          id?: string
          nome?: string
          slug?: string
        }
        Relationships: []
      }
      glossario_termos: {
        Row: {
          criado_em: string
          definicao: string
          disciplina_id: string | null
          id: string
          termo: string
        }
        Insert: {
          criado_em?: string
          definicao: string
          disciplina_id?: string | null
          id?: string
          termo: string
        }
        Update: {
          criado_em?: string
          definicao?: string
          disciplina_id?: string | null
          id?: string
          termo?: string
        }
        Relationships: [
          {
            foreignKeyName: "glossario_termos_disciplina_id_fkey"
            columns: ["disciplina_id"]
            isOneToOne: false
            referencedRelation: "disciplinas"
            referencedColumns: ["id"]
          },
        ]
      }
      interesses_aluno: {
        Row: {
          cargo_id: string
          criado_em: string
          id: string
          user_id: string
        }
        Insert: {
          cargo_id: string
          criado_em?: string
          id?: string
          user_id: string
        }
        Update: {
          cargo_id?: string
          criado_em?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "interesses_aluno_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          concurso_id: string | null
          criado_em: string
          email: string
          id: string
          origem: Json | null
          pagina: string | null
        }
        Insert: {
          concurso_id?: string | null
          criado_em?: string
          email: string
          id?: string
          origem?: Json | null
          pagina?: string | null
        }
        Update: {
          concurso_id?: string | null
          criado_em?: string
          email?: string
          id?: string
          origem?: Json | null
          pagina?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_concurso_id_fkey"
            columns: ["concurso_id"]
            isOneToOne: false
            referencedRelation: "concursos"
            referencedColumns: ["id"]
          },
        ]
      }
      limite_tentativas: {
        Row: {
          chave: string
          contagem: number
          janela: string
        }
        Insert: {
          chave: string
          contagem?: number
          janela: string
        }
        Update: {
          chave?: string
          contagem?: number
          janela?: string
        }
        Relationships: []
      }
      matriculas: {
        Row: {
          criado_em: string
          curso_id: string
          user_id: string
        }
        Insert: {
          criado_em?: string
          curso_id: string
          user_id: string
        }
        Update: {
          criado_em?: string
          curso_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "matriculas_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      modulos: {
        Row: {
          curso_id: string
          id: string
          ordem: number
          titulo: string
        }
        Insert: {
          curso_id: string
          id?: string
          ordem: number
          titulo: string
        }
        Update: {
          curso_id?: string
          id?: string
          ordem?: number
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "modulos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      guias_profissoes: {
        Row: {
          area: string
          atualizado_em: string
          capa_credito: string | null
          capa_path: string | null
          capa_url: string | null
          conteudo: string
          criado_em: string
          curso_chamada: string | null
          curso_link: string | null
          cursos_slugs: string[]
          facebook_post_id: string | null
          facebook_postado_em: string | null
          faq: Json
          hashtags: string[]
          id: string
          instagram_postado_em: string | null
          palavras_chave: string[]
          profissao: string
          publicado_em: string | null
          resumo: string
          seo_descricao: string | null
          seo_titulo: string | null
          slug: string
          status: string
          titulo: string
        }
        Insert: {
          area?: string
          atualizado_em?: string
          capa_credito?: string | null
          capa_path?: string | null
          capa_url?: string | null
          conteudo: string
          criado_em?: string
          curso_chamada?: string | null
          curso_link?: string | null
          cursos_slugs?: string[]
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          faq?: Json
          hashtags?: string[]
          id?: string
          instagram_postado_em?: string | null
          palavras_chave?: string[]
          profissao: string
          publicado_em?: string | null
          resumo: string
          seo_descricao?: string | null
          seo_titulo?: string | null
          slug: string
          status?: string
          titulo: string
        }
        Update: {
          area?: string
          atualizado_em?: string
          capa_credito?: string | null
          capa_path?: string | null
          capa_url?: string | null
          conteudo?: string
          criado_em?: string
          curso_chamada?: string | null
          curso_link?: string | null
          cursos_slugs?: string[]
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          faq?: Json
          hashtags?: string[]
          id?: string
          instagram_postado_em?: string | null
          palavras_chave?: string[]
          profissao?: string
          publicado_em?: string | null
          resumo?: string
          seo_descricao?: string | null
          seo_titulo?: string | null
          slug?: string
          status?: string
          titulo?: string
        }
        Relationships: []
      }
      pesquisas_satisfacao: {
        Row: {
          aplicacao: number
          autoriza_depoimento: boolean
          clareza: number
          comentario: string | null
          criado_em: string
          curso_id: string
          depoimento: string | null
          duracao: string
          exercicios: number
          id: string
          material: number
          recomendacao: number
          satisfacao: number
          user_id: string
        }
        Insert: {
          autoriza_depoimento?: boolean
          depoimento?: string | null
          aplicacao: number
          clareza: number
          comentario?: string | null
          criado_em?: string
          curso_id: string
          duracao: string
          exercicios: number
          id?: string
          material: number
          recomendacao: number
          satisfacao: number
          user_id?: string
        }
        Update: {
          autoriza_depoimento?: boolean
          depoimento?: string | null
          aplicacao?: number
          clareza?: number
          comentario?: string | null
          criado_em?: string
          curso_id?: string
          duracao?: string
          exercicios?: number
          id?: string
          material?: number
          recomendacao?: number
          satisfacao?: number
          user_id?: string
        }
        Relationships: []
      }
      pedidos: {
        Row: {
          atualizado_em: string
          cupom: string | null
          criado_em: string
          entrega_enviada_em: string | null
          gateway: string
          gateway_charge_id: string | null
          gateway_conta: string
          id: string
          mercadopago_order_id: string | null
          mercadopago_payment_id: string | null
          mercadopago_preference_id: string | null
          origem: Json | null
          produto_id: string
          status: string
          user_id: string
          valor_centavos: number
        }
        Insert: {
          atualizado_em?: string
          cupom?: string | null
          criado_em?: string
          entrega_enviada_em?: string | null
          gateway?: string
          gateway_charge_id?: string | null
          gateway_conta?: string
          id?: string
          mercadopago_order_id?: string | null
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          origem?: Json | null
          produto_id: string
          status?: string
          user_id: string
          valor_centavos: number
        }
        Update: {
          atualizado_em?: string
          cupom?: string | null
          criado_em?: string
          entrega_enviada_em?: string | null
          gateway?: string
          gateway_charge_id?: string | null
          gateway_conta?: string
          id?: string
          mercadopago_order_id?: string | null
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          origem?: Json | null
          produto_id?: string
          status?: string
          user_id?: string
          valor_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_progresso: {
        Row: {
          concluido_em: string
          item: string
          produto_id: string
          user_id: string
        }
        Insert: {
          concluido_em?: string
          item: string
          produto_id: string
          user_id: string
        }
        Update: {
          concluido_em?: string
          item?: string
          produto_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_progresso_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          apostilas_slugs: string[]
          atualizado_em: string
          autor: string
          capa_credito: string | null
          capa_path: string | null
          capa_url: string | null
          categoria: string
          certame_tipo: string | null
          conteudo: string
          criado_em: string
          destaque: boolean
          edital_numero: string | null
          edital_url: string | null
          esfera: string | null
          facebook_post_id: string | null
          facebook_postado_em: string | null
          hashtags: string[]
          id: string
          importancia: number
          palavras_chave: string[]
          publicado_em: string | null
          regiao: string | null
          resumo: string | null
          retificacoes: string | null
          seo_descricao: string | null
          seo_titulo: string | null
          slug: string
          status: string
          titulo: string
          uf: string | null
        }
        Insert: {
          apostilas_slugs?: string[]
          atualizado_em?: string
          autor?: string
          capa_credito?: string | null
          capa_path?: string | null
          capa_url?: string | null
          categoria?: string
          certame_tipo?: string | null
          conteudo?: string
          criado_em?: string
          destaque?: boolean
          edital_numero?: string | null
          edital_url?: string | null
          esfera?: string | null
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          hashtags?: string[]
          id?: string
          importancia?: number
          palavras_chave?: string[]
          publicado_em?: string | null
          regiao?: string | null
          resumo?: string | null
          retificacoes?: string | null
          seo_descricao?: string | null
          seo_titulo?: string | null
          slug: string
          status?: string
          titulo: string
          uf?: string | null
        }
        Update: {
          apostilas_slugs?: string[]
          atualizado_em?: string
          autor?: string
          capa_credito?: string | null
          capa_path?: string | null
          capa_url?: string | null
          categoria?: string
          certame_tipo?: string | null
          conteudo?: string
          criado_em?: string
          destaque?: boolean
          edital_numero?: string | null
          edital_url?: string | null
          esfera?: string | null
          facebook_post_id?: string | null
          facebook_postado_em?: string | null
          hashtags?: string[]
          id?: string
          importancia?: number
          palavras_chave?: string[]
          publicado_em?: string | null
          regiao?: string | null
          resumo?: string | null
          retificacoes?: string | null
          seo_descricao?: string | null
          seo_titulo?: string | null
          slug?: string
          status?: string
          titulo?: string
          uf?: string | null
        }
        Relationships: []
      }
      produto_combo_itens: {
        Row: {
          produto_combo_id: string
          produto_item_id: string
        }
        Insert: {
          produto_combo_id: string
          produto_item_id: string
        }
        Update: {
          produto_combo_id?: string
          produto_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "produto_combo_itens_produto_combo_id_fkey"
            columns: ["produto_combo_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produto_combo_itens_produto_item_id_fkey"
            columns: ["produto_item_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos: {
        Row: {
          apostila_storage_path: string | null
          ativo: boolean
          cargo_id: string | null
          certificado_horas: number | null
          certificado_requer_horas: number | null
          concurso_id: string | null
          criado_em: string
          curso_id: string | null
          descricao: string | null
          id: string
          inclui_apostila: boolean
          inclui_simulado: boolean
          nome: string
          preco_centavos: number
          slug: string
          tipo: string
        }
        Insert: {
          apostila_storage_path?: string | null
          ativo?: boolean
          cargo_id?: string | null
          certificado_horas?: number | null
          certificado_requer_horas?: number | null
          concurso_id?: string | null
          criado_em?: string
          curso_id?: string | null
          descricao?: string | null
          id?: string
          inclui_apostila?: boolean
          inclui_simulado?: boolean
          nome: string
          preco_centavos: number
          slug: string
          tipo?: string
        }
        Update: {
          apostila_storage_path?: string | null
          ativo?: boolean
          cargo_id?: string | null
          certificado_horas?: number | null
          certificado_requer_horas?: number | null
          concurso_id?: string | null
          criado_em?: string
          curso_id?: string | null
          descricao?: string | null
          id?: string
          inclui_apostila?: boolean
          inclui_simulado?: boolean
          nome?: string
          preco_centavos?: number
          slug?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "produtos_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produtos_concurso_id_fkey"
            columns: ["concurso_id"]
            isOneToOne: false
            referencedRelation: "concursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "produtos_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          apostila_enviada_em: string | null
          atualizado_em: string | null
          criado_em: string
          foto_url: string | null
          id: string
          nome: string | null
          profissao: string | null
        }
        Insert: {
          apostila_enviada_em?: string | null
          atualizado_em?: string | null
          criado_em?: string
          foto_url?: string | null
          profissao?: string | null
          id: string
          nome?: string | null
        }
        Update: {
          apostila_enviada_em?: string | null
          atualizado_em?: string | null
          criado_em?: string
          foto_url?: string | null
          profissao?: string | null
          id?: string
          nome?: string | null
        }
        Relationships: []
      }
      progresso_aulas: {
        Row: {
          aula_id: string
          concluida_em: string | null
          iniciada_em: string
          tempo_seg: number
          ultimo_ping: string | null
          user_id: string
        }
        Insert: {
          aula_id: string
          concluida_em?: string | null
          iniciada_em?: string
          tempo_seg?: number
          ultimo_ping?: string | null
          user_id: string
        }
        Update: {
          aula_id?: string
          concluida_em?: string | null
          iniciada_em?: string
          tempo_seg?: number
          ultimo_ping?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "progresso_aulas_aula_id_fkey"
            columns: ["aula_id"]
            isOneToOne: false
            referencedRelation: "aulas"
            referencedColumns: ["id"]
          },
        ]
      }
      redacoes: {
        Row: {
          apostila_id: string | null
          atualizado_em: string
          avaliacao: Json | null
          corrigida_em: string | null
          criado_em: string
          id: string
          modo: string
          nota: number | null
          nota_max: number | null
          status: string
          sugestoes_usadas: number
          tema: string
          texto: string
          user_id: string
        }
        Insert: {
          apostila_id?: string | null
          atualizado_em?: string
          avaliacao?: Json | null
          corrigida_em?: string | null
          criado_em?: string
          id?: string
          modo?: string
          nota?: number | null
          nota_max?: number | null
          status?: string
          sugestoes_usadas?: number
          tema: string
          texto?: string
          user_id: string
        }
        Update: {
          apostila_id?: string | null
          atualizado_em?: string
          avaliacao?: Json | null
          corrigida_em?: string | null
          criado_em?: string
          id?: string
          modo?: string
          nota?: number | null
          nota_max?: number | null
          status?: string
          sugestoes_usadas?: number
          tema?: string
          texto?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "redacoes_apostila_id_fkey"
            columns: ["apostila_id"]
            isOneToOne: false
            referencedRelation: "apostilas"
            referencedColumns: ["id"]
          },
        ]
      }
      questoes: {
        Row: {
          alternativas: Json
          ano: number | null
          ativa: boolean
          banca_id: string
          capitulo: number | null
          capitulo_secao: string | null
          cargo_id: string | null
          comentario: string | null
          concurso_id: string
          criado_em: string
          diagrama_svg: string | null
          dica: string | null
          dificuldade: string | null
          disciplina_id: string
          enunciado: string
          gabarito: string
          id: string
          inspirada_em: string | null
        }
        Insert: {
          alternativas: Json
          ano?: number | null
          ativa?: boolean
          banca_id: string
          capitulo?: number | null
          capitulo_secao?: string | null
          cargo_id?: string | null
          comentario?: string | null
          concurso_id: string
          criado_em?: string
          diagrama_svg?: string | null
          dica?: string | null
          dificuldade?: string | null
          disciplina_id: string
          enunciado: string
          gabarito: string
          id?: string
          inspirada_em?: string | null
        }
        Update: {
          alternativas?: Json
          ano?: number | null
          ativa?: boolean
          banca_id?: string
          capitulo?: number | null
          capitulo_secao?: string | null
          cargo_id?: string | null
          comentario?: string | null
          concurso_id?: string
          criado_em?: string
          diagrama_svg?: string | null
          dica?: string | null
          dificuldade?: string | null
          disciplina_id?: string
          enunciado?: string
          gabarito?: string
          id?: string
          inspirada_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questoes_banca_id_fkey"
            columns: ["banca_id"]
            isOneToOne: false
            referencedRelation: "bancas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questoes_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questoes_concurso_id_fkey"
            columns: ["concurso_id"]
            isOneToOne: false
            referencedRelation: "concursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questoes_disciplina_id_fkey"
            columns: ["disciplina_id"]
            isOneToOne: false
            referencedRelation: "disciplinas"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_questoes: {
        Row: {
          alternativas: Json
          ativa: boolean
          comentario: string | null
          curso_id: string
          enunciado: string
          etapa_horas: number | null
          gabarito: string
          id: string
        }
        Insert: {
          alternativas: Json
          ativa?: boolean
          comentario?: string | null
          curso_id: string
          enunciado: string
          gabarito: string
          id?: string
        }
        Update: {
          alternativas?: Json
          ativa?: boolean
          comentario?: string | null
          curso_id?: string
          enunciado?: string
          etapa_horas?: number | null
          gabarito?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questoes_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      tentativas_quiz: {
        Row: {
          curso_id: string
          etapa_horas: number | null
          finalizado_em: string | null
          id: string
          iniciado_em: string
          nota: number | null
          questoes_ids: string[]
          respostas: Json
          user_id: string
        }
        Insert: {
          curso_id: string
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string
          nota?: number | null
          questoes_ids: string[]
          respostas?: Json
          user_id: string
        }
        Update: {
          curso_id?: string
          etapa_horas?: number | null
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string
          nota?: number | null
          questoes_ids?: string[]
          respostas?: Json
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tentativas_quiz_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      tentativas_simulado: {
        Row: {
          cargo_id: string
          finalizado_em: string | null
          id: string
          iniciado_em: string
          nota: number | null
          produto_id: string
          questoes_ids: string[]
          respostas: Json
          user_id: string
        }
        Insert: {
          cargo_id: string
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string
          nota?: number | null
          produto_id: string
          questoes_ids: string[]
          respostas?: Json
          user_id: string
        }
        Update: {
          cargo_id?: string
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string
          nota?: number | null
          produto_id?: string
          questoes_ids?: string[]
          respostas?: Json
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tentativas_simulado_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tentativas_simulado_produto_id_fkey"
            columns: ["produto_id"]
            isOneToOne: false
            referencedRelation: "produtos"
            referencedColumns: ["id"]
          },
        ]
      }
      visitas_paginas: {
        Row: {
          atualizado_em: string
          caminho: string
          total: number
        }
        Insert: {
          atualizado_em?: string
          caminho: string
          total?: number
        }
        Update: {
          atualizado_em?: string
          caminho?: string
          total?: number
        }
        Relationships: []
      }
      whatsapp_mensagens: {
        Row: {
          criado_em: string
          direcao: string
          id: string
          nome: string | null
          telefone: string
          texto: string | null
          tipo: string
          wamid: string | null
        }
        Insert: {
          criado_em?: string
          direcao: string
          id?: string
          nome?: string | null
          telefone: string
          texto?: string | null
          tipo?: string
          wamid?: string | null
        }
        Update: {
          criado_em?: string
          direcao?: string
          id?: string
          nome?: string | null
          telefone?: string
          texto?: string | null
          tipo?: string
          wamid?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _creditar: {
        Args: {
          p_motivo: string
          p_produto: string
          p_ref: string
          p_user: string
          p_valor: number
        }
        Returns: boolean
      }
      abandonar_simulado: {
        Args: { p_tentativa_id: string }
        Returns: undefined
      }
      abrir_aula: { Args: { p_aula_id: string }; Returns: undefined }
      apagar_curriculos_inativos: { Args: never; Returns: number }
      capitulo_da_questao: {
        Args: { p_produto_id: string; p_questao_id: string }
        Returns: {
          numero: number
          secao: string
        }[]
      }
      concluir_aula: { Args: { p_aula_id: string }; Returns: undefined }
      minutos_concluidos_hoje: { Args: { p_curso: string; p_user: string }; Returns: number }
      registrar_tempo_aula: { Args: { p_aula_id: string }; Returns: number }
      conferir_miniquiz: {
        Args: { p_letra: string; p_questao_id: string }
        Returns: {
          comentario: string
          correta: boolean
          gabarito: string
        }[]
      }
      creditar_estudo: {
        Args: { p_motivo: string; p_ref: string; p_slug: string }
        Returns: number
      }
      creditos_saldo: { Args: { p_produto_id: string }; Returns: number }
      criar_pedido_por_slug: {
        Args: { p_slug: string; p_cupom?: string }
        Returns: {
          pedido_id: string
          produto_nome: string
          valor_centavos: number
        }[]
      }
      criar_pedido_premium: {
        Args: never
        Returns: {
          pedido_id: string
          produto_nome: string
          valor_centavos: number
        }[]
      }
      curso_pronto_para_prova: {
        Args: { p_curso: string; p_user: string }
        Returns: boolean
      }
      desempenho_simulado: {
        Args: { p_tentativa_id: string }
        Returns: {
          acertos: number
          disciplina_nome: string
          total: number
        }[]
      }
      emitir_certificado:
        | { Args: { p_curso_id: string; p_nome: string }; Returns: string }
        | {
            Args: {
              p_cpf?: string
              p_curso_id: string
              p_doc_numero?: string
              p_doc_tipo?: string
              p_nome: string
              p_pais?: string
            }
            Returns: string
          }
      minhas_etapas_curso: {
        Args: { p_curso: string }
        Returns: { aprovado: boolean; aulas_exigidas: number; horas: number; melhor_nota: number | null; tem_questionario: boolean }[]
      }
      minha_etapa_certificado: {
        Args: { p_curso: string }
        Returns: { compradas: number | null; feitas: number; liberadas: number; total: number }[]
      }
      finalizar_quiz: {
        Args: { p_respostas: Json; p_tentativa_id: string }
        Returns: {
          acertos: number
          aprovado: boolean
          nota: number
          nota_minima: number
          total: number
        }[]
      }
      finalizar_simulado: {
        Args: { p_respostas: Json; p_tentativa_id: string }
        Returns: {
          acertos: number
          nota: number
          total: number
        }[]
      }
      finalizar_simulado_gratis: {
        Args: { p_respostas: Json; p_tentativa_id: string }
        Returns: {
          acertos: number
          nota: number
          total: number
        }[]
      }
      iniciar_quiz: {
        Args: { p_curso_id: string; p_etapa_horas?: number }
        Returns: {
          alternativas: Json
          enunciado: string
          ordem: number
          questao_id: string
          tentativa_id: string
        }[]
      }
      iniciar_simulado: {
        Args: {
          p_cargo_id: string
          p_produto_id: string
          p_quantidade?: number
        }
        Returns: {
          alternativas: Json
          diagrama_svg: string
          dica: string
          disciplina_nome: string
          enunciado: string
          inspirada_em: string
          ordem: number
          questao_id: string
          tentativa_id: string
        }[]
      }
      iniciar_simulado_gratis: {
        Args: never
        Returns: {
          alternativas: Json
          diagrama_svg: string
          disciplina_nome: string
          enunciado: string
          inspirada_em: string
          ordem: number
          questao_id: string
          tentativa_id: string
        }[]
      }
      marcar_apostila_enviada: { Args: never; Returns: undefined }
      marcar_item_plano: {
        Args: { p_concluido: boolean; p_item: string; p_slug: string }
        Returns: undefined
      }
      marcar_topico_cronograma: {
        Args: { p_concluido: boolean; p_topico_id: string }
        Returns: undefined
      }
      matricular_curso: { Args: { p_curso_slug: string }; Returns: string }
      miniquiz_da_aula: {
        Args: { p_aula_id: string }
        Returns: {
          alternativas: Json
          enunciado: string
          ordem: number
          questao_id: string
        }[]
      }
      parcial_simulado: {
        Args: { p_tentativa_id: string }
        Returns: {
          acertos: number
          disciplina_nome: string
          respondidas: number
        }[]
      }
      registrar_order_pagamento: {
        Args: { p_order_id: string; p_payment_id?: string; p_pedido_id: string }
        Returns: undefined
      }
      percentual_cupom: { Args: { p_cupom: string; p_produto: string }; Returns: number }
      avaliacoes_cursos: { Args: never; Returns: { curso_id: string; media: number; total: number }[] }
      depoimentos_curso: { Args: { p_curso_id: string }; Returns: { nome: string; texto: string; nota: number; criado_em: string }[] }
      saldo_redacao: { Args: { p_user: string }; Returns: number | null }
      registrar_tentativa: {
        Args: { p_chave: string; p_janela_segundos: number; p_limite: number }
        Returns: boolean
      }
      registrar_visita: { Args: { p_caminho: string }; Returns: number }
      retomar_simulado: {
        Args: { p_produto_id: string }
        Returns: {
          alternativas: Json
          diagrama_svg: string
          dica: string
          disciplina_nome: string
          enunciado: string
          inspirada_em: string
          ordem: number
          questao_id: string
          resposta: string
          tentativa_id: string
        }[]
      }
      revisao_quiz: {
        Args: { p_tentativa_id: string }
        Returns: {
          alternativas: Json
          comentario: string
          enunciado: string
          gabarito: string
          marcada: string
          ordem: number
        }[]
      }
      salvar_resposta_simulado: {
        Args: { p_letra: string; p_questao_id: string; p_tentativa_id: string }
        Returns: undefined
      }
      sortear_perguntas_vf: {
        Args: {
          p_cargo_id: string
          p_produto_id: string
          p_quantidade?: number
        }
        Returns: {
          alternativa: string
          correta: boolean
          enunciado: string
        }[]
      }
      total_curriculos_gerados: { Args: never; Returns: number }
      usar_dica: {
        Args: { p_produto_id: string; p_questao_id: string }
        Returns: {
          cobrado: boolean
          dica: string
          motivo: string
          ok: boolean
          saldo: number
        }[]
      }
      validar_certificado: {
        Args: { p_codigo: string }
        Returns: {
          assinado_aluno_em: string
          assinado_instituicao_em: string
          hash_conferencia: string | null
          data_inicio: string | null
          data_conclusao: string | null
          carga_horaria_horas: number
          cpf_mascarado: string | null
          curso_nome: string
          curso_slug: string
          doc_mascarado: string | null
          doc_tipo: string | null
          emitido_em: string
          nome_completo: string
          pais: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

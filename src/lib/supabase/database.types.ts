export type InquiryStatus = "new" | "contacted" | "closed";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "fulfilled"
  | "cancelled";

export type ProductBadgeRow = "New" | "Popular";

export type AnalyticsEventTypeRow =
  | "page_visit"
  | "quote_button_click"
  | "form_submission_contact"
  | "form_submission_quote"
  | "add_to_cart"
  | "begin_checkout"
  | "order_placed";

/** Supabase client schema — keep in sync with supabase/migrations. */
export type Database = {
  public: {
    Tables: {
      analytics_events: {
        Row: {
          id: string;
          created_at: string;
          event_type: AnalyticsEventTypeRow;
          visitor_token: string | null;
          page_path: string | null;
        };
        Insert: {
          event_type: AnalyticsEventTypeRow;
          visitor_token?: string | null;
          page_path?: string | null;
        };
        Update: never;
        Relationships: [];
      };
      inquiries: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          status: InquiryStatus;
          priority: "low" | "medium" | "high";
          assigned_to: string | null;
          name: string;
          email: string;
          organisation: string | null;
          message: string;
        };
        Insert: {
          name: string;
          email: string;
          organisation?: string | null;
          message: string;
          status?: InquiryStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
        };
        Update: {
          status?: InquiryStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
          organisation?: string | null;
          message?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      quote_requests: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          status: InquiryStatus;
          priority: "low" | "medium" | "high";
          assigned_to: string | null;
          name: string;
          phone: string;
          email: string;
          service_slug: string;
          property_type: string;
          location: string;
          message: string;
        };
        Insert: {
          name: string;
          phone: string;
          email: string;
          service_slug: string;
          property_type: string;
          location: string;
          message: string;
          status?: InquiryStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
        };
        Update: {
          status?: InquiryStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      product_categories: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          slug: string;
          name: string;
          description: string;
          sort_order: number;
          short_blurb: string;
          hero_image_url: string | null;
          is_active: boolean;
        };
        Insert: {
          slug: string;
          name: string;
          description?: string;
          sort_order?: number;
          short_blurb?: string;
          hero_image_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          slug?: string;
          name?: string;
          description?: string;
          sort_order?: number;
          short_blurb?: string;
          hero_image_url?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      cms_pages: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          slug: string;
          title: string;
          description: string;
          is_active: boolean;
        };
        Insert: {
          slug: string;
          title: string;
          description?: string;
          is_active?: boolean;
        };
        Update: {
          slug?: string;
          title?: string;
          description?: string;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      cms_page_blocks: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          page_id: string;
          block_key: string;
          block_type: string;
          payload_json: unknown;
          sort_order: number;
          is_published: boolean;
          published_at: string | null;
        };
        Insert: {
          page_id: string;
          block_key: string;
          block_type: string;
          payload_json?: unknown;
          sort_order?: number;
          is_published?: boolean;
          published_at?: string | null;
        };
        Update: {
          block_key?: string;
          block_type?: string;
          payload_json?: unknown;
          sort_order?: number;
          is_published?: boolean;
          published_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cms_page_blocks_page_id_fkey";
            columns: ["page_id"];
            isOneToOne: false;
            referencedRelation: "cms_pages";
            referencedColumns: ["id"];
          },
        ];
      };
      media_assets: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          title: string;
          alt_text: string;
          file_url: string;
          storage_path: string | null;
          mime_type: string | null;
          tags: string[];
          created_by: string | null;
          is_active: boolean;
        };
        Insert: {
          title: string;
          alt_text?: string;
          file_url: string;
          storage_path?: string | null;
          mime_type?: string | null;
          tags?: string[];
          created_by?: string | null;
          is_active?: boolean;
        };
        Update: {
          title?: string;
          alt_text?: string;
          file_url?: string;
          storage_path?: string | null;
          mime_type?: string | null;
          tags?: string[];
          created_by?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          category_id: string;
          slug: string;
          name: string;
          summary: string;
          description: string;
          price_ghs: string;
          price_label: string;
          badge: ProductBadgeRow | null;
          is_active: boolean;
          image_url: string | null;
        };
        Insert: {
          category_id: string;
          slug: string;
          name: string;
          summary: string;
          description: string;
          price_ghs: number;
          price_label: string;
          badge?: ProductBadgeRow | null;
          is_active?: boolean;
          image_url?: string | null;
        };
        Update: {
          category_id?: string;
          slug?: string;
          name?: string;
          summary?: string;
          description?: string;
          price_ghs?: number;
          price_label?: string;
          badge?: ProductBadgeRow | null;
          is_active?: boolean;
          image_url?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "product_categories";
            referencedColumns: ["id"];
          },
        ];
      };
      shopping_carts: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          session_key: string;
        };
        Insert: {
          session_key: string;
        };
        Update: {
          updated_at?: string;
        };
        Relationships: [];
      };
      shopping_cart_items: {
        Row: {
          id: string;
          created_at: string;
          cart_id: string;
          product_id: string;
          quantity: number;
        };
        Insert: {
          cart_id: string;
          product_id: string;
          quantity: number;
        };
        Update: {
          quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "shopping_cart_items_cart_id_fkey";
            columns: ["cart_id"];
            isOneToOne: false;
            referencedRelation: "shopping_carts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "shopping_cart_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          status: OrderStatus;
          priority: "low" | "medium" | "high";
          assigned_to: string | null;
          payment_provider: string | null;
          payment_reference: string | null;
          payment_status: "unpaid" | "initiated" | "paid" | "failed";
          paid_at: string | null;
          customer_name: string;
          customer_email: string;
          customer_phone: string | null;
          notes: string | null;
          total_ghs: string;
          cart_session_key: string | null;
        };
        Insert: {
          status?: OrderStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
          payment_provider?: string | null;
          payment_reference?: string | null;
          payment_status?: "unpaid" | "initiated" | "paid" | "failed";
          paid_at?: string | null;
          customer_name: string;
          customer_email: string;
          customer_phone?: string | null;
          notes?: string | null;
          total_ghs: number;
          cart_session_key?: string | null;
        };
        Update: {
          status?: OrderStatus;
          priority?: "low" | "medium" | "high";
          assigned_to?: string | null;
          payment_provider?: string | null;
          payment_reference?: string | null;
          payment_status?: "unpaid" | "initiated" | "paid" | "failed";
          paid_at?: string | null;
          customer_name?: string;
          customer_email?: string;
          customer_phone?: string | null;
          notes?: string | null;
          total_ghs?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      inquiry_activity_log: {
        Row: {
          id: string;
          created_at: string;
          inquiry_id: string;
          actor: string;
          action_type: string;
          note: string | null;
        };
        Insert: {
          inquiry_id: string;
          actor: string;
          action_type: string;
          note?: string | null;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "inquiry_activity_log_inquiry_id_fkey";
            columns: ["inquiry_id"];
            isOneToOne: false;
            referencedRelation: "inquiries";
            referencedColumns: ["id"];
          },
        ];
      };
      quote_request_activity_log: {
        Row: {
          id: string;
          created_at: string;
          quote_request_id: string;
          actor: string;
          action_type: string;
          note: string | null;
        };
        Insert: {
          quote_request_id: string;
          actor: string;
          action_type: string;
          note?: string | null;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "quote_request_activity_log_quote_request_id_fkey";
            columns: ["quote_request_id"];
            isOneToOne: false;
            referencedRelation: "quote_requests";
            referencedColumns: ["id"];
          },
        ];
      };
      order_activity_log: {
        Row: {
          id: string;
          created_at: string;
          order_id: string;
          actor: string;
          action_type: string;
          note: string | null;
        };
        Insert: {
          order_id: string;
          actor: string;
          action_type: string;
          note?: string | null;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "order_activity_log_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
        ];
      };
      order_items: {
        Row: {
          id: string;
          created_at: string;
          order_id: string;
          product_id: string | null;
          product_slug: string;
          product_name: string;
          unit_price_ghs: string;
          quantity: number;
        };
        Insert: {
          order_id: string;
          product_id?: string | null;
          product_slug: string;
          product_name: string;
          unit_price_ghs: number;
          quantity: number;
        };
        Update: never;
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_shop_order: {
        Args: {
          p_session_key: string;
          p_customer_name: string;
          p_customer_email: string;
          p_customer_phone: string;
          p_notes: string;
        };
        Returns: string;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

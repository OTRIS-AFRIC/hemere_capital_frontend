import { apiClient } from "@/lib/api-client";
import { BlogPost, PaginatedResponse, Media } from "@/types/blog";

export const blogService = {
    // ================= ENTRÉES PUBLIQUES =================

    // GET /api/blog/posts
    async getPublicPosts(page = 1, perPage = 15): Promise<PaginatedResponse<BlogPost>> {
        return apiClient.get<PaginatedResponse<BlogPost>>(`/blog/posts?page=${page}&per_page=${perPage}`);
    },

    // GET /api/blog/posts/{slug}
    async getPublicPostBySlug(slug: string): Promise<{ data: BlogPost }> {
        return apiClient.get<{ data: BlogPost }>(`/blog/posts/${slug}`);
    },

    // ================= ENTRÉES ADMIN =================

    // GET /api/blog/admin/posts
    async getAdminPosts(): Promise<{ data: BlogPost[] }> {
        return apiClient.get<{ data: BlogPost[] }>("/blog/admin/posts");
    },

    // GET /api/blog/admin/posts/{id}
    async getAdminPostById(id: number): Promise<{ data: BlogPost }> {
        return apiClient.get<{ data: BlogPost }>(`/blog/admin/posts/${id}`);
    },

    // POST /api/blog/admin/posts
    async createPost(formData: FormData): Promise<{ data: BlogPost }> {
        return apiClient.post<{ data: BlogPost }>("/blog/admin/posts", formData);
    },

    // PUT /api/blog/admin/posts/{id}
    async updatePost(id: number, formData: FormData): Promise<{ data: BlogPost }> {
        return apiClient.post<{ data: BlogPost }>(`/blog/admin/posts/${id}`, formData);
    },

    // DELETE /api/blog/admin/posts/{id}
    async deletePost(id: number): Promise<{ message: string }> {
        return apiClient.delete<{ message: string }>(`/blog/admin/posts/${id}`);
    },

    // POST /api/blog/admin/posts/{id}/media/attach
    async attachMedia(postId: number, mediaId: number, collection: "featured" | "gallery" | "inline"): Promise<{ data: Media }> {
        return apiClient.post<{ data: Media }>(`/blog/admin/posts/${postId}/media/attach`, {
            media_id: mediaId,
            collection
        });
    },

    // POST /api/blog/admin/posts/{id}/media/{mediaId}/detach
    async detachMedia(postId: number, mediaId: number): Promise<{ data: Media }> {
        return apiClient.post<{ data: Media }>(`/blog/admin/posts/${postId}/media/${mediaId}/detach`);
    }
};

export const mediaService = {
    // GET /api/media
    async getUnattachedMedia(): Promise<{ data: Media[] }> {
        return apiClient.get<{ data: Media[] }>("/media");
    },

    // POST /api/media
    async uploadMedia(formData: FormData): Promise<{ data: Media }> {
        return apiClient.post<{ data: Media }>("/media", formData);
    },

    // DELETE /api/media/{id}
    async deleteMedia(id: number): Promise<{ message: string }> {
        return apiClient.delete<{ message: string }>(`/media/${id}`);
    },

    // PATCH /api/media/{id}
    async updateMediaMetadata(id: number, data: { alt?: string; sort_order?: number }): Promise<{ data: Media }> {
        // La méthode PATCH s'aligne sur le JSON natif dans ton apiClient
        return apiClient.post<{ data: Media }>(`/media/${id}`, { ...data, _method: "PATCH" });
    }
};
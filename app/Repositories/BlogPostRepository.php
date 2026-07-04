<?php

namespace App\Repositories;

use App\Models\BlogPost;
use Illuminate\Database\Eloquent\Builder;

class BlogPostRepository extends BaseRepository
{
    public function __construct()
    {
        parent::__construct(new BlogPost);
    }

    protected function applyFilters(Builder $query, array $filters): Builder
    {
        if (! empty($filters['published'])) {
            $query->where('is_published', true);
        }

        if (! empty($filters['category_id'])) {
            $query->where('blog_category_id', $filters['category_id']);
        }

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function (Builder $q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }

        return $query->with(['category', 'author'])->latest('published_at');
    }

    public function findPublishedBySlug(string $slug): ?BlogPost
    {
        return $this->query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->with(['category', 'author'])
            ->first();
    }
}

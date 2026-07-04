import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import FileUpload from '../../components/FileUpload';

const emptyForm = {
    title: '', slug: '', excerpt: '', content: '', status: 'draft', published_at: '', featured_image: '',
};

export default function BlogForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [form, setForm] = useState(emptyForm);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!isEdit) return;
        adminApi.get(`/blog/${id}`)
            .then(({ data }) => {
                const p = data.data || data;
                setForm({
                    title: p.title || '',
                    slug: p.slug || '',
                    excerpt: p.excerpt || '',
                    content: p.content || '',
                    status: p.status || 'draft',
                    published_at: p.published_at ? p.published_at.slice(0, 10) : '',
                    featured_image: p.featured_image || '',
                });
            })
            .finally(() => setLoading(false));
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => {
            const next = { ...prev, [name]: value };
            if (name === 'title' && !isEdit) {
                next.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            }
            return next;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEdit) {
                await adminApi.put(`/blog/${id}`, form);
                toast.success('Post updated');
            } else {
                await adminApi.post('/blog', form);
                toast.success('Post created');
            }
            navigate('/admin/blog');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save failed');
        } finally {
            setSaving(false);
        }
    };

    const handleImageUpload = async (files) => {
        const formData = new FormData();
        formData.append('image', files[0]);
        try {
            const { data } = await adminApi.post('/blog/upload-image', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setForm((prev) => ({ ...prev, featured_image: data.url || data.path }));
            toast.success('Image uploaded');
        } catch {
            toast.error('Image upload failed');
        }
    };

    if (loading) return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>{isEdit ? 'Edit Post' : 'New Post'}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/blog" className="text-decoration-none">Blog</Link> / {isEdit ? 'Edit' : 'New'}
                    </p>
                </div>
            </div>

            <div className="admin-card">
                <div className="admin-card-body">
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="row g-3">
                            <div className="col-md-8">
                                <label className="form-label">Title *</label>
                                <input type="text" name="title" className="form-control" value={form.title} onChange={handleChange} required />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Slug</label>
                                <input type="text" name="slug" className="form-control" value={form.slug} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Publish Date</label>
                                <input type="date" name="published_at" className="form-control" value={form.published_at} onChange={handleChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Excerpt</label>
                                <textarea name="excerpt" className="form-control" rows={2} value={form.excerpt} onChange={handleChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Content *</label>
                                <textarea name="content" className="form-control" rows={12} value={form.content} onChange={handleChange} required />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Featured Image</label>
                                {form.featured_image && (
                                    <img src={form.featured_image} alt="" className="img-fluid rounded mb-2" style={{ maxHeight: 120 }} />
                                )}
                                <FileUpload accept="image/*" onUpload={handleImageUpload} />
                            </div>
                        </div>
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-admin-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Post'}</button>
                            <button type="button" className="btn btn-admin-outline" onClick={() => navigate('/admin/blog')}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

import React, { useEffect, useState } from 'react';
import { ArrowLeft, LogOut, RefreshCw, ShieldCheck, ImagePlus, Save, Package, Images, Palette, Settings, Search, Download, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS, GALLERY_ITEMS, SITE_IMAGES, applySiteContent } from '../data/siteData.js';
import { PARTY_THEMES } from '../components/ShopByTheme.jsx';

const statuses = ['pending', 'confirmed', 'preparing', 'completed', 'cancelled'];
const payments = ['unpaid', 'paid', 'refunded'];
const inputStyle = { width: '100%', padding: 11, border: '1px solid #dedede', borderRadius: 7, font: 'inherit', boxSizing: 'border-box', background: '#fff', color: '#222' };
const primary = { border: '1px solid #222', borderRadius: 7, padding: '10px 14px', background: '#222', color: '#fff', fontWeight: 600, cursor: 'pointer' };
const secondary = { ...primary, background: '#fff', color: '#222', border: '1px solid #d5d5d5' };

async function compressImage(file) {
  if (!file || !file.type.startsWith('image/')) throw new Error('Choose an image file.');
  if (file.size > 12 * 1024 * 1024) throw new Error('Choose an image smaller than 12 MB.');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.72));
  if (!blob) throw new Error('Could not process this image.');
  if (blob.size > 340 * 1024) throw new Error('Image is still too large after compression. Choose a smaller photo.');
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read image.'));
    reader.readAsDataURL(blob);
  });
}

export default function AdminPage() {
  const [mode, setMode] = useState('loading');
  const [form, setForm] = useState({ email: '', password: '', setupKey: '' });
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [tab, setTab] = useState('orders');
  const [contentSection, setContentSection] = useState('catalog');
  const [content, setContent] = useState({});
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ kind: 'decoration', name: '', category: 'Birthday Decorations', price: '', image: '', shortDesc: '', fullDesc: '', tag: '', weightPrices: '', flavourShort: 'Custom flavour', themeIds: [] });
  const visibleRecords = records.filter(record => {
    const term = orderSearch.trim().toLowerCase();
    const matchesSearch = !term || [record.reference, record.customer_name, record.phone, record.email, record.item_name, record.address].some(value => String(value || '').toLowerCase().includes(term));
    return matchesSearch && (paymentFilter === 'all' || record.payment_status === paymentFilter);
  });

  async function api(url, options = {}) {
    const response = await fetch(url, { credentials: 'same-origin', ...options, headers: { 'content-type': 'application/json', ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Request failed.');
    return data;
  }
  async function loadContent() {
    const data = await api('/api/admin/content');
    setContent(data.content || {});
    applySiteContent(data.content || {});
    window.dispatchEvent(new Event('site-content-updated'));
  }
  async function load() {
    try {
      const me = await api('/api/admin/me');
      setEmail(me.email); setMode('dashboard');
      const data = await api('/api/admin/requests'); setRecords(data.requests || []);
      await loadContent();
    } catch {
      try {
        const state = await api('/api/admin/setup-status');
        setMode(state.setupRequired ? (state.setupAvailable ? 'setup' : 'not-configured') : 'login');
      } catch { setMode('error'); }
    }
  }
  useEffect(() => { load(); }, []);
  async function refresh() {
    setBusy(true); setError('');
    try {
      const suffix = filter === 'all' ? '' : '?status=' + encodeURIComponent(filter);
      const data = await api('/api/admin/requests' + suffix); setRecords(data.requests || []);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  useEffect(() => { if (mode === 'dashboard' && tab === 'orders') refresh(); }, [filter, mode]);
  async function authenticate(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const endpoint = mode === 'setup' ? '/api/admin/setup' : '/api/admin/login';
      const data = await api(endpoint, { method: 'POST', body: JSON.stringify(form) });
      setEmail(data.email); setMode('dashboard');
      const list = await api('/api/admin/requests'); setRecords(list.requests || []);
      await loadContent();
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function update(id, patch) {
    setBusy(true); setError('');
    try {
      await api('/api/admin/requests/' + id, { method: 'PATCH', body: JSON.stringify(patch) });
      await refresh();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  function exportOrders() {
    const columns = ['reference', 'request_type', 'customer_name', 'phone', 'email', 'item_name', 'event_date', 'event_time', 'address', 'notes', 'amount', 'payment_method', 'payment_status', 'status'];
    const safeCell = value => {
      let text = String(value ?? '');
      if (['=', '+', '-', '@', '\\t', '\\r'].includes(text.charAt(0))) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const csv = [columns, ...visibleRecords.map(record => columns.map(key => record[key] ?? ''))]
      .map(row => row.map(safeCell).join(',')).join('\\r\\n');
    const blob = new Blob(['\\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'decoration-orders-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('CSV export prepared for ' + visibleRecords.length + ' visible orders.');
  }
  async function logout() {
    try { await api('/api/admin/logout', { method: 'POST', body: '{}' }); } catch {}
    setRecords([]); setMode('login');
  }
  function field(key, label, type) {
    return <label style={{ display: 'grid', gap: 7, color: '#444', fontSize: 14, fontWeight: 600 }}>{label}<input required type={type || 'text'} minLength={key === 'password' && mode === 'setup' ? 12 : undefined} maxLength={key === 'password' ? 64 : undefined} autoComplete={key === 'password' ? (mode === 'setup' ? 'new-password' : 'current-password') : key === 'email' ? 'username' : 'off'} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={inputStyle} /></label>;
  }
  function savedValue(key, fallback = {}) { return content[key] || fallback; }
  function patchDraft(key, fallback, fieldName, value) {
    setContent(prev => ({ ...prev, [key]: { ...(prev[key] || fallback), [fieldName]: value } }));
  }
  async function createProduct(e) {
    e.preventDefault();
    if (!newProduct.name.trim()) { setError('Enter a product name.'); return; }
    if (!newProduct.image) { setError('Upload a product photo before saving.'); return; }
    if (!Number.isFinite(Number(newProduct.price)) || Number(newProduct.price) < 0) { setError('Enter a valid price in rupees.'); return; }
    if (newProduct.kind === 'cake' && !newProduct.weightPrices.trim()) { setError('Add at least one cake size and price, for example: 1 kg = 999.'); return; }
    const id = `custom-${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;
    const slugBase = newProduct.name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 65) || 'new-item';
    const value = { ...newProduct, themeIds: newProduct.kind === 'decoration' ? newProduct.themeIds : [], isCustom: true, slug: `${slugBase}-${id.slice(-5)}`, sku: `YS-${id.slice(-6).toUpperCase()}`, price: Math.round(Number(newProduct.price)) };
    setBusy(true); setError(''); setNotice('');
    try {
      await api('/api/admin/content', { method: 'PUT', body: JSON.stringify({ key: `product:${id}`, value }) });
      await loadContent();
      setNewProduct({ kind: 'decoration', name: '', category: 'Birthday Decorations', price: '', image: '', shortDesc: '', fullDesc: '', tag: '', weightPrices: '', flavourShort: 'Custom flavour', themeIds: [] });
      setShowAddProduct(false);
      setNotice('New catalogue item added and published.');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function chooseNewProductImage(file) {
    if (!file) return;
    setBusy(true); setError('');
    try {
      const image = await compressImage(file);
      setNewProduct(prev => ({ ...prev, image }));
      setNotice('Photo added. Save the new catalogue item to publish it.');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function saveContent(key, fallback) {
    setBusy(true); setError(''); setNotice('');
    try {
      const value = content[key] || fallback;
      await api('/api/admin/content', { method: 'PUT', body: JSON.stringify({ key, value }) });
      await loadContent();
      setNotice('Saved. Your website content is updated.');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function imageField(key, fallback, fieldName = 'image') {
    const picker = document.createElement('input');
    picker.type = 'file'; picker.accept = 'image/*'; picker.style.display = 'none';
    document.body.appendChild(picker);
    picker.onchange = async () => {
      const file = picker.files?.[0]; if (!file) { picker.remove(); return; }
      setBusy(true); setError(''); setNotice('');
      try {
        const image = await compressImage(file);
        const value = { ...(content[key] || fallback), [fieldName]: image };
        setContent(prev => ({ ...prev, [key]: value }));
        setNotice('Photo ready. Click Save on this item to publish it.');
      } catch (e) { setError(e.message); } finally { setBusy(false); picker.remove(); }
    };
    picker.oncancel = () => picker.remove();
    picker.click();
  }
  const tabButton = (id, label, Icon) => <button key={id} onClick={() => { setTab(id); setError(''); setNotice(''); }} style={{ ...secondary, background: tab === id ? '#222' : '#fff', color: tab === id ? '#fff' : '#222', display: 'inline-flex', alignItems: 'center', gap: 8 }}><Icon size={15}/>{label}</button>;
  const contentButton = (id, label) => <button key={id} onClick={() => setContentSection(id)} style={{ ...secondary, padding: '8px 12px', background: contentSection === id ? '#222' : '#fff', color: contentSection === id ? '#fff' : '#222' }}>{label}</button>;
  const editorCard = (title, subtitle, key, fallback, fields, imageAlt) => {
    const value = savedValue(key, fallback);
    return <article key={key} style={{ border: '1px solid #e5e5e5', borderRadius: 10, padding: 16, display: 'grid', gap: 12, background: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start', flexWrap: 'wrap' }}>
        <div><strong style={{ fontSize: 16 }}>{title}</strong>{subtitle && <p style={{ margin: '4px 0 0', color: '#666', fontSize: 13 }}>{subtitle}</p>}</div>
        <button disabled={busy} onClick={() => saveContent(key, fallback)} style={{ ...primary, display: 'inline-flex', alignItems: 'center', gap: 7 }}><Save size={14}/>Save</button>
      </div>
      {fields.map(item => <label key={item.key} style={{ display: 'grid', gap: 6, color: '#444', fontSize: 13, fontWeight: 600 }}>{item.label}
        {item.multiTheme ? <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(145px,1fr))', gap: 8 }}>{PARTY_THEMES.map(theme => <label key={theme.id} style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 500, background: '#fafafa', padding: 8, border: '1px solid #eee', borderRadius: 6 }}><input type="checkbox" checked={(value[item.key] || fallback[item.key] || []).includes(theme.id)} onChange={e => { const current = value[item.key] || fallback[item.key] || []; patchDraft(key, fallback, item.key, e.target.checked ? [...current, theme.id] : current.filter(id => id !== theme.id)); }}/>{theme.label}</label>)}</div> : item.multiline ? <textarea rows={3} value={value[item.key] ?? fallback[item.key] ?? ''} onChange={e => patchDraft(key, fallback, item.key, e.target.value)} style={{ ...inputStyle, resize: 'vertical' }}/> : <input type={item.type || 'text'} min={item.type === 'number' ? 0 : undefined} step={item.type === 'number' ? 1 : undefined} value={value[item.key] ?? fallback[item.key] ?? ''} onChange={e => patchDraft(key, fallback, item.key, item.type === 'number' ? Number(e.target.value) : e.target.value)} style={inputStyle}/>}
      </label>)}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <img src={value.image || fallback.image} alt={imageAlt || title} style={{ width: 108, height: 82, objectFit: 'cover', borderRadius: 7, border: '1px solid #eee', background: '#fff' }}/>
        <div style={{ display: 'grid', gap: 8 }}>
          <button disabled={busy} onClick={() => imageField(key, fallback)} style={{ ...secondary, display: 'inline-flex', alignItems: 'center', gap: 7 }}><ImagePlus size={14}/>Upload / replace photo</button>
          <span style={{ color: '#777', fontSize: 12 }}>WebP photo, compressed automatically. Max 340 KB after compression.</span>
        </div>
      </div>
    </article>;
  };

  if (mode === 'loading') return <div style={{ maxWidth: 1100, margin: '60px auto', padding: 24, background: '#fff' }}>Loading admin panel…</div>;
  if (['setup', 'login', 'not-configured', 'error'].includes(mode)) return (
    <div style={{ minHeight: '75vh', background: '#fff', padding: '55px 18px', display: 'grid', placeItems: 'center' }}>
      <form onSubmit={authenticate} style={{ width: 'min(100%, 430px)', background: '#fff', padding: 30, border: '1px solid #e5e5e5', borderRadius: 10, display: 'grid', gap: 18, boxSizing: 'border-box' }}>
        <a href="#/" style={{ color: '#444', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 7, fontSize: 14 }}><ArrowLeft size={15}/> Back to website</a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><ShieldCheck size={28} color="#222"/><div><h1 style={{ margin: 0, fontSize: 25 }}>Studio Admin</h1><p style={{ margin: '4px 0 0', color: '#666', fontSize: 13 }}>{mode === 'setup' ? 'Create the first administrator account' : 'Sign in to manage your website'}</p></div></div>
        {mode === 'setup' && field('setupKey', 'One-time setup key', 'password')}
        {field('email', 'Admin email', 'email')}
        {field('password', mode === 'setup' ? 'Password (12–64 characters)' : 'Password', 'password')}
        {mode === 'not-configured' && <p style={{ color: '#555', background: '#f5f5f5', padding: 13, borderRadius: 7 }}>Add ADMIN_SETUP_KEY and SESSION_SECRET as encrypted secrets in Cloudflare Pages, then reload this page.</p>}
        {mode === 'error' && <p>Could not connect to the admin API. Try again after deployment.</p>}
        {error && <p role="alert" style={{ color: '#a12d2d', margin: 0 }}>{error}</p>}
        {!['not-configured', 'error'].includes(mode) && <button disabled={busy} style={primary}>{busy ? 'Please wait…' : mode === 'setup' ? 'Create admin account' : 'Sign in'}</button>}
      </form>
    </div>
  );
  return (
    <div style={{ background: '#fff', color: '#222', minHeight: '80vh', padding: '35px 18px 70px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 22 }}>
          <div><span style={{ color: '#777', fontSize: 12, letterSpacing: 1.5 }}>YOUR CELEBRATION STUDIO</span><h1 style={{ margin: '5px 0', color: '#222', fontSize: 30 }}>Studio Admin</h1><p style={{ margin: 0, color: '#666' }}>Signed in as {email}</p></div>
          <button onClick={logout} style={secondary}><LogOut size={14}/> Sign out</button>
        </div>
        <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginBottom: 20 }}>{tabButton('orders','Orders & bookings',Package)}{tabButton('content','Website content',Images)}</div>
        {error && <p role="alert" style={{ color: '#a12d2d', background: '#fff1f1', padding: 12, borderRadius: 7 }}>{error}</p>}
        {notice && <p role="status" style={{ color: '#245b35', background: '#f0f8f1', padding: 12, borderRadius: 7 }}>{notice}</p>}
        {tab === 'orders' ? <>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}><h2 style={{ margin: 0 }}>Orders & Bookings</h2><button onClick={refresh} disabled={busy} style={secondary}><RefreshCw size={14}/> Refresh</button></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>{['all', ...statuses].map(s => <button key={s} onClick={() => setFilter(s)} style={{ ...secondary, background: filter === s ? '#222' : '#fff', color: filter === s ? '#fff' : '#222', textTransform: 'capitalize' }}>{s === 'all' ? 'All requests' : s}</button>)}</div>
          <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginBottom: 12 }}>
            <button type="button" disabled={!visibleRecords.length} onClick={exportOrders} style={{ ...secondary, display: 'inline-flex', alignItems: 'center', gap: 7 }}><Download size={14}/> Export visible orders (CSV)</button>
            <button type="button" onClick={() => { setOrderSearch(''); setPaymentFilter('all'); setFilter('all'); }} style={{ ...secondary, display: 'inline-flex', alignItems: 'center', gap: 7 }}><X size={14}/> Clear filters</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 10, marginBottom: 18 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 9, border: '1px solid #dedede', borderRadius: 7, padding: '0 11px', background: '#fff', color: '#666' }}><Search size={16}/><input type="search" value={orderSearch} onChange={e => setOrderSearch(e.target.value)} placeholder="Search name, phone, item or reference" aria-label="Search orders" style={{ ...inputStyle, border: 0, padding: '11px 0', outline: 0 }}/></label>
            <select value={paymentFilter} onChange={e => setPaymentFilter(e.target.value)} aria-label="Filter by payment status" style={inputStyle}><option value="all">All payment statuses</option>{payments.map(value => <option key={value} value={value}>{value[0].toUpperCase()+value.slice(1)}</option>)}</select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12, marginBottom: 22 }}>{[['Requests', records.length], ['Pending', records.filter(r => r.status === 'pending').length], ['Confirmed', records.filter(r => r.status === 'confirmed').length], ['Paid', records.filter(r => r.payment_status === 'paid').length]].map(([label, value]) => <div key={label} style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 9, padding: 16 }}><div style={{ color: '#666', fontSize: 13 }}>{label}</div><strong style={{ fontSize: 27 }}>{value}</strong></div>)}</div>
          <div style={{ display: 'grid', gap: 13 }}>
            {visibleRecords.map(r => <article key={r.id} className="admin-order-card" style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 10, padding: 18, display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(145px,180px)', gap: 18 }}>
              <div><strong>{r.reference}</strong> <span style={{ fontSize: 12, background: '#f4f4f4', padding: '4px 8px', borderRadius: 20 }}>{r.request_type.replace('_', ' ')}</span><h3 style={{ margin: '10px 0 5px' }}>{r.item_name || 'Celebration enquiry'}</h3><p style={{ margin: '3px 0', color: '#555' }}>{r.customer_name} · <a href={'tel:' + r.phone}>{r.phone}</a>{r.email ? ' · ' + r.email : ''}</p><p style={{ margin: '3px 0', color: '#555' }}>Event: <b>{r.event_date}</b>{r.event_time ? ' at ' + r.event_time : ''}{r.address ? ' · ' + r.address : ''}</p>{r.notes && <p style={{ margin: '8px 0 0', color: '#555', whiteSpace: 'pre-wrap' }}>{r.notes}</p>}<p style={{ margin: '8px 0 0', color: '#555', fontSize: 13 }}>Amount: ₹{Number(r.amount || 0).toLocaleString('en-IN')} · Payment: {r.payment_method.toUpperCase()}</p></div>
              <div style={{ display: 'grid', gap: 8, alignContent: 'start' }}><label style={{ fontSize: 12, color: '#555' }}>Order status<select value={r.status} onChange={e => update(r.id, { status: e.target.value })} style={{ ...inputStyle, padding: 8, textTransform: 'capitalize' }}>{statuses.map(v => <option key={v}>{v}</option>)}</select></label><label style={{ fontSize: 12, color: '#555' }}>Payment status<select value={r.payment_status} onChange={e => update(r.id, { paymentStatus: e.target.value })} style={{ ...inputStyle, padding: 8, textTransform: 'capitalize' }}>{payments.map(v => <option key={v}>{v}</option>)}</select></label></div>
            </article>)}
            {!visibleRecords.length && <div style={{ textAlign: 'center', padding: 45, background: '#fff', border: '1px solid #e5e5e5', borderRadius: 10, color: '#666' }}>{records.length ? 'No orders match your search and payment filters.' : 'No requests found for this status.'}</div>}
          </div>
        </> : <>
          <h2 style={{ margin: '0 0 6px' }}>Edit website content</h2>
          <p style={{ margin: '0 0 18px', color: '#666' }}>Change prices, descriptions and photos. Save each item to publish the changes.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>{contentButton('catalog','Decorations & cakes')}{contentButton('gallery','Gallery photos')}{contentButton('themes','Kids themes')}{contentButton('sections','Page sections')}</div>
          {contentSection === 'catalog' && <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
              <div><strong>{ALL_CATALOG_ITEMS.length} catalogue items</strong><p style={{ margin: '4px 0 0', color: '#666', fontSize: 13 }}>Add new decoration designs or cake products. They appear on the public catalogue after saving.</p></div>
              <button type="button" onClick={() => { setShowAddProduct(v => !v); setError(''); setNotice(''); }} style={primary}><ImagePlus size={15}/> {showAddProduct ? 'Close new item form' : 'Add new design / product'}</button>
            </div>
            {showAddProduct && <form onSubmit={createProduct} style={{ border: '1px solid #dcdcdc', borderRadius: 10, padding: 18, marginBottom: 18, display: 'grid', gap: 13, background: '#fff' }}>
              <h3 style={{ margin: 0 }}>Add to catalogue</h3>
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Item type<select value={newProduct.kind} onChange={e => setNewProduct(p => ({ ...p, kind: e.target.value, category: e.target.value === 'cake' ? 'Custom Cakes' : 'Birthday Decorations' }))} style={inputStyle}><option value="decoration">Decoration design</option><option value="cake">Cake product</option></select></label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Product / design name<input required maxLength={140} value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Blue and Silver Birthday Setup" style={inputStyle}/></label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Category<input required maxLength={80} list="catalog-category-options" value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))} placeholder="Choose or type a new category" style={inputStyle}/><datalist id="catalog-category-options">{(newProduct.kind === 'cake' ? ['Birthday Cakes','Chocolate Cakes','Designer Cakes','Photo Cakes','Anniversary Cakes','Custom Cakes'] : ['Birthday Decorations','Anniversary Decorations','Baby Shower Decorations','Room Decorations','Balloon Arches','Balloon Backdrops','Surprise Decorations','Custom Event Decorations']).map(x => <option key={x} value={x}/>)}</datalist></label>
              {newProduct.kind === 'decoration' && <fieldset style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: 12, display: 'grid', gap: 9 }}><legend style={{ fontSize: 13, fontWeight: 600, color: '#444' }}>Assign to theme (only selected themes will show this design)</legend><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(145px,1fr))', gap: 8 }}>{PARTY_THEMES.map(theme => <label key={theme.id} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#444' }}><input type="checkbox" checked={newProduct.themeIds.includes(theme.id)} onChange={e => setNewProduct(p => ({ ...p, themeIds: e.target.checked ? [...p.themeIds, theme.id] : p.themeIds.filter(id => id !== theme.id) }))}/>{theme.label}</label>)}</div></fieldset>}\n              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Starting price (₹)<input required type="number" min="0" step="1" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} style={inputStyle}/></label>
              {newProduct.kind === 'cake' && <><label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Cake size prices (one per line: 1 kg = 999)<textarea required rows={3} value={newProduct.weightPrices} onChange={e => setNewProduct(p => ({ ...p, weightPrices: e.target.value }))} placeholder={'0.5 kg = 599\n1 kg = 999\n2 kg = 1799'} style={{ ...inputStyle, resize: 'vertical' }}/></label><label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Flavour<input value={newProduct.flavourShort} onChange={e => setNewProduct(p => ({ ...p, flavourShort: e.target.value }))} style={inputStyle}/></label></>}
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Short description<textarea rows={2} maxLength={700} value={newProduct.shortDesc} onChange={e => setNewProduct(p => ({ ...p, shortDesc: e.target.value }))} style={{ ...inputStyle, resize: 'vertical' }}/></label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Full description<textarea rows={3} maxLength={3000} value={newProduct.fullDesc} onChange={e => setNewProduct(p => ({ ...p, fullDesc: e.target.value }))} style={{ ...inputStyle, resize: 'vertical' }}/></label>
              <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 600, color: '#444' }}>Badge / label<input maxLength={40} value={newProduct.tag} onChange={e => setNewProduct(p => ({ ...p, tag: e.target.value }))} placeholder="Optional" style={inputStyle}/></label>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                {newProduct.image && <img src={newProduct.image} alt="New catalogue preview" style={{ width: 112, height: 82, objectFit: 'cover', borderRadius: 7, border: '1px solid #ddd' }}/>}
                <label style={{ ...secondary, display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}><ImagePlus size={14}/> {newProduct.image ? 'Replace photo' : 'Upload product photo'}<input type="file" accept="image/*" disabled={busy} onChange={e => chooseNewProductImage(e.target.files?.[0])} style={{ display: 'none' }}/></label>
                <span style={{ color: '#777', fontSize: 12 }}>Required. Automatically compressed to WebP (max 340 KB).</span>
              </div>
              <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}><button disabled={busy} style={primary}>{busy ? 'Saving…' : 'Save and publish item'}</button><button type="button" onClick={() => setShowAddProduct(false)} style={secondary}>Cancel</button></div>
            </form>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: 14 }}>{ALL_CATALOG_ITEMS.map(item => editorCard(item.name, item.kind === 'cake' ? 'Cake product' : 'Decoration package', 'product:' + item.id, { name: item.name, price: item.price, image: item.image, shortDesc: item.shortDesc, fullDesc: item.fullDesc, tag: item.tag || '', themeIds: item.themeIds || [], weightPrices: (item.weights || []).map(weight => weight.label + ' = ' + weight.price).join('\n') }, [{key:'name',label:'Product name'},{key:'price',label:'Starting price (₹)',type:'number'},...(item.kind === 'cake' ? [{key:'weightPrices',label:'Cake size prices (one per line: 1 kg = 999)',multiline:true}] : []),{key:'tag',label:'Badge / label'},{key:'themeIds',label:'Show this design under these themes',multiTheme:true},{key:'shortDesc',label:'Short description',multiline:true},{key:'fullDesc',label:'Full description',multiline:true}]))}</div>
          </>}
          {contentSection === 'gallery' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: 14 }}>{GALLERY_ITEMS.map(item => editorCard(item.title, item.category, 'gallery:' + item.id, { title: item.title, caption: item.caption, image: item.image }, [{key:'title',label:'Photo title'},{key:'caption',label:'Caption',multiline:true}]))}</div>}
          {contentSection === 'themes' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 14 }}>{PARTY_THEMES.map(item => editorCard(item.label, 'Kids party theme', 'theme:' + item.id, { image: item.image, desc: item.desc }, [{key:'desc',label:'Theme description',multiline:true}]))}</div>}
          {contentSection === 'sections' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: 14 }}>{editorCard('About page photo', 'Main studio image on the About Us page', 'section:about', { image: SITE_IMAGES.about }, [])}</div>}
          <div style={{ marginTop: 20, padding: 14, border: '1px solid #e5e5e5', borderRadius: 8, color: '#666', fontSize: 13, display: 'flex', gap: 9, alignItems: 'start' }}><Settings size={16}/> Images are compressed in your browser and saved in the existing database. Use original photos that you own or have permission to publish. The entire website uses a plain white background.</div>
        </>}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowLeft, LogOut, RefreshCw, ShieldCheck } from 'lucide-react';

const statuses = ['pending', 'confirmed', 'preparing', 'completed', 'cancelled'];
const payments = ['unpaid', 'paid', 'refunded'];
const inputStyle = { width: '100%', padding: 12, border: '1px solid #ddd5d0', borderRadius: 8, font: 'inherit', boxSizing: 'border-box' };
const primary = { border: 0, borderRadius: 8, padding: '11px 16px', background: '#622e39', color: '#fff', fontWeight: 600, cursor: 'pointer' };

export default function AdminPage() {
  const [mode, setMode] = useState('loading');
  const [form, setForm] = useState({ email: '', password: '', setupKey: '' });
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');

  async function api(url, options = {}) {
    const response = await fetch(url, { credentials: 'same-origin', ...options, headers: { 'content-type': 'application/json', ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Request failed.');
    return data;
  }
  async function load() {
    try {
      const me = await api('/api/admin/me');
      setEmail(me.email); setMode('dashboard');
      const data = await api('/api/admin/requests'); setRecords(data.requests || []);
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
  useEffect(() => { if (mode === 'dashboard') refresh(); }, [filter, mode]);
  async function authenticate(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const endpoint = mode === 'setup' ? '/api/admin/setup' : '/api/admin/login';
      const data = await api(endpoint, { method: 'POST', body: JSON.stringify(form) });
      setEmail(data.email); setMode('dashboard');
      const list = await api('/api/admin/requests'); setRecords(list.requests || []);
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function update(id, patch) {
    setBusy(true); setError('');
    try {
      await api('/api/admin/requests/' + id, { method: 'PATCH', body: JSON.stringify(patch) });
      await refresh();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function logout() {
    try { await api('/api/admin/logout', { method: 'POST', body: '{}' }); } catch {}
    setRecords([]); setMode('login');
  }
  function field(key, label, type) {
    return <label style={{ display: 'grid', gap: 7, color: '#554945', fontSize: 14, fontWeight: 600 }}>{label}<input required type={type || 'text'} minLength={key === 'password' && mode === 'setup' ? 6 : undefined} maxLength={key === 'password' && mode === 'setup' ? 8 : undefined} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={inputStyle} /></label>;
  }
  if (mode === 'loading') return <div style={{ maxWidth: 1100, margin: '60px auto', padding: 24 }}>Loading admin panel…</div>;
  if (['setup', 'login', 'not-configured', 'error'].includes(mode)) return (
    <div style={{ minHeight: '75vh', background: '#fbf8f6', padding: '55px 18px', display: 'grid', placeItems: 'center' }}>
      <form onSubmit={authenticate} style={{ width: 'min(100%, 430px)', background: '#fff', padding: 30, border: '1px solid #eadfda', borderRadius: 14, display: 'grid', gap: 18, boxSizing: 'border-box' }}>
        <a href="#/" style={{ color: '#765d56', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 7, fontSize: 14 }}><ArrowLeft size={15}/> Back to website</a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><ShieldCheck size={28} color="#622e39"/><div><h1 style={{ margin: 0, fontSize: 25 }}>Studio Admin</h1><p style={{ margin: '4px 0 0', color: '#7b6b65', fontSize: 13 }}>{mode === 'setup' ? 'Create the first administrator account' : 'Sign in to manage customer requests'}</p></div></div>
        {mode === 'setup' && field('setupKey', 'One-time setup key', 'password')}
        {field('email', 'Admin email', 'email')}
        {field('password', mode === 'setup' ? 'Password (6–8 characters)' : 'Password', 'password')}
        {mode === 'not-configured' && <p style={{ color: '#79520e', background: '#fff5dc', padding: 13, borderRadius: 8 }}>Add ADMIN_SETUP_KEY and SESSION_SECRET as encrypted secrets in Cloudflare Pages, then reload this page.</p>}
        {mode === 'error' && <p>Could not connect to the admin API. Try again after deployment.</p>}
        {error && <p role="alert" style={{ color: '#a12d2d', margin: 0 }}>{error}</p>}
        {!['not-configured', 'error'].includes(mode) && <button disabled={busy} style={primary}>{busy ? 'Please wait…' : mode === 'setup' ? 'Create admin account' : 'Sign in'}</button>}
      </form>
    </div>
  );
  return (
    <div style={{ background: '#fbf8f6', minHeight: '80vh', padding: '42px 18px 70px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 26 }}>
          <div><span style={{ color: '#8c6b61', fontSize: 12, letterSpacing: 2 }}>YOUR CELEBRATION STUDIO</span><h1 style={{ margin: '5px 0', color: '#302522', fontSize: 32 }}>Orders & Bookings</h1><p style={{ margin: 0, color: '#75655f' }}>Signed in as {email}</p></div>
          <div style={{ display: 'flex', gap: 9 }}><button onClick={refresh} style={{ ...primary, background: '#fff', color: '#622e39', border: '1px solid #d9c8c2' }}><RefreshCw size={14}/> Refresh</button><button onClick={logout} style={primary}><LogOut size={14}/> Sign out</button></div>
        </div>
        {error && <p role="alert" style={{ color: '#a12d2d', background: '#fff0ed', padding: 12 }}>{error}</p>}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>{['all', ...statuses].map(s => <button key={s} onClick={() => setFilter(s)} style={{ ...primary, background: filter === s ? '#622e39' : '#fff', color: filter === s ? '#fff' : '#5d4842', border: '1px solid #dfd2cc', textTransform: 'capitalize' }}>{s === 'all' ? 'All requests' : s}</button>)}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12, marginBottom: 22 }}>{[['Requests', records.length], ['Pending', records.filter(r => r.status === 'pending').length], ['Confirmed', records.filter(r => r.status === 'confirmed').length], ['Paid', records.filter(r => r.payment_status === 'paid').length]].map(([label, value]) => <div key={label} style={{ background: '#fff', border: '1px solid #eadfda', borderRadius: 10, padding: 17 }}><div style={{ color: '#85736c', fontSize: 13 }}>{label}</div><strong style={{ fontSize: 27 }}>{value}</strong></div>)}</div>
        <div style={{ display: 'grid', gap: 13 }}>
          {records.map(r => <article key={r.id} style={{ background: '#fff', border: '1px solid #eadfda', borderRadius: 12, padding: 18, display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(145px,180px)', gap: 18 }}>
            <div><strong style={{ color: '#622e39' }}>{r.reference}</strong> <span style={{ fontSize: 12, background: '#f6eeeb', padding: '4px 8px', borderRadius: 20 }}>{r.request_type.replace('_', ' ')}</span><h3 style={{ margin: '10px 0 5px', color: '#302522' }}>{r.item_name || 'Celebration enquiry'}</h3><p style={{ margin: '3px 0', color: '#665650' }}>{r.customer_name} · <a href={'tel:' + r.phone}>{r.phone}</a>{r.email ? ' · ' + r.email : ''}</p><p style={{ margin: '3px 0', color: '#665650' }}>Event: <b>{r.event_date}</b>{r.event_time ? ' at ' + r.event_time : ''}{r.address ? ' · ' + r.address : ''}</p>{r.item_sku && <p style={{ margin: '3px 0', color: '#82716b', fontSize: 13 }}>SKU: {r.item_sku}</p>}{r.notes && <p style={{ margin: '8px 0 0', color: '#665650', whiteSpace: 'pre-wrap' }}>{r.notes}</p>}<p style={{ margin: '8px 0 0', color: '#665650', fontSize: 13 }}>Amount: ₹{Number(r.amount || 0).toLocaleString('en-IN')} · Payment: {r.payment_method.toUpperCase()}</p></div>
            <div style={{ display: 'grid', gap: 8, alignContent: 'start' }}><label style={{ fontSize: 12, color: '#77665f' }}>Order status<select value={r.status} onChange={e => update(r.id, { status: e.target.value })} style={{ ...inputStyle, padding: 8, textTransform: 'capitalize' }}>{statuses.map(v => <option key={v}>{v}</option>)}</select></label><label style={{ fontSize: 12, color: '#77665f' }}>Payment status<select value={r.payment_status} onChange={e => update(r.id, { paymentStatus: e.target.value })} style={{ ...inputStyle, padding: 8, textTransform: 'capitalize' }}>{payments.map(v => <option key={v}>{v}</option>)}</select></label></div>
          </article>)}
          {!records.length && <div style={{ textAlign: 'center', padding: 45, background: '#fff', border: '1px solid #eadfda', borderRadius: 12, color: '#75655f' }}>No requests found for this filter.</div>}
        </div>
      </div>
    </div>
  );
}

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { supabaseConfig } from './supabase-config.js';

const supabase = createClient(supabaseConfig.url, supabaseConfig.key);

const loginSection = document.getElementById('login-section');
const uploadSection = document.getElementById('upload-section');
const loginForm = document.getElementById('login-form');
const uploadForm = document.getElementById('upload-form');
const logoutBtn = document.getElementById('logout-btn');

supabase.auth.onAuthStateChange((event, session) => {
    if (session) {
        loginSection.style.display = 'none';
        uploadSection.style.display = 'block';
        loadFiles();
    } else {
        loginSection.style.display = 'block';
        uploadSection.style.display = 'none';
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) {
        document.getElementById('login-error').textContent = 'Invalid credentials';
    }
});

logoutBtn.addEventListener('click', () => {
    supabase.auth.signOut();
});

uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const topic = document.getElementById('topic-select').value;
    const title = document.getElementById('file-title').value;
    const fileType = document.getElementById('file-type').value;
    const file = document.getElementById('file-input').files[0];
    const status = document.getElementById('upload-status');
    
    if (!file) {
        status.textContent = 'Please select a file';
        status.style.color = '#ef4444';
        return;
    }
    
    status.textContent = 'Uploading...';
    status.style.color = '#667eea';
    
    const fileName = `${Date.now()}_${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
        .from('resources')
        .upload(`${topic}/${fileName}`, file);
    
    if (uploadError) {
        status.textContent = 'Upload failed';
        status.style.color = '#ef4444';
        return;
    }
    
    const { data: urlData } = supabase.storage.from('resources').getPublicUrl(`${topic}/${fileName}`);
    
    const { error: dbError } = await supabase.from('resources').insert({
        topic,
        title,
        file_type: fileType,
        file_url: urlData.publicUrl,
        file_name: file.name
    });
    
    if (dbError) {
        status.textContent = 'Failed to save metadata';
        status.style.color = '#ef4444';
        return;
    }
    
    status.textContent = 'Upload successful!';
    status.style.color = '#10b981';
    uploadForm.reset();
    loadFiles();
});

async function loadFiles() {
    const container = document.getElementById('files-container');
    container.innerHTML = '<p>Loading...</p>';
    
    const { data, error } = await supabase
        .from('resources')
        .select('*')
        .order('uploaded_at', { ascending: false });
    
    if (error || !data.length) {
        container.innerHTML = '<p>No files uploaded yet</p>';
        return;
    }
    
    container.innerHTML = '';
    data.forEach(file => {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.innerHTML = `
            <div class="file-info">
                <h4>${file.title}</h4>
                <p>${file.topic} - ${file.file_type}</p>
            </div>
            <button class="btn-delete" data-id="${file.id}" data-path="${file.topic}/${file.file_name}">Delete</button>
        `;
        container.appendChild(div);
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            if (!confirm('Delete this file?')) return;
            
            const id = e.target.dataset.id;
            const path = e.target.dataset.path;
            
            await supabase.from('resources').delete().eq('id', id);
            await supabase.storage.from('resources').remove([path]);
            loadFiles();
        });
    });
}

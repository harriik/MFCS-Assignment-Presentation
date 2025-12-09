import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject, listAll } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js';
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);
const db = getFirestore(app);

const loginSection = document.getElementById('login-section');
const uploadSection = document.getElementById('upload-section');
const loginForm = document.getElementById('login-form');
const uploadForm = document.getElementById('upload-form');
const logoutBtn = document.getElementById('logout-btn');
const loginError = document.getElementById('login-error');
const uploadStatus = document.getElementById('upload-status');

onAuthStateChanged(auth, (user) => {
    if (user) {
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
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        loginError.textContent = '';
    } catch (error) {
        loginError.textContent = 'Invalid credentials';
    }
});

logoutBtn.addEventListener('click', () => {
    signOut(auth);
});

uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const topic = document.getElementById('topic-select').value;
    const title = document.getElementById('file-title').value;
    const fileType = document.getElementById('file-type').value;
    const file = document.getElementById('file-input').files[0];
    
    if (!file) {
        uploadStatus.textContent = 'Please select a file';
        uploadStatus.style.color = '#ef4444';
        return;
    }
    
    uploadStatus.textContent = 'Uploading...';
    uploadStatus.style.color = '#667eea';
    
    try {
        const storageRef = ref(storage, `resources/${topic}/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        
        await addDoc(collection(db, 'resources'), {
            topic,
            title,
            fileType,
            downloadURL,
            fileName: file.name,
            storagePath: storageRef.fullPath,
            uploadedAt: new Date().toISOString()
        });
        
        uploadStatus.textContent = 'File uploaded successfully!';
        uploadStatus.style.color = '#10b981';
        uploadForm.reset();
        loadFiles();
    } catch (error) {
        uploadStatus.textContent = 'Upload failed: ' + error.message;
        uploadStatus.style.color = '#ef4444';
    }
});

async function loadFiles() {
    const filesContainer = document.getElementById('files-container');
    filesContainer.innerHTML = '<p>Loading...</p>';
    
    try {
        const q = query(collection(db, 'resources'), orderBy('uploadedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            filesContainer.innerHTML = '<p>No files uploaded yet</p>';
            return;
        }
        
        filesContainer.innerHTML = '';
        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <div class="file-info">
                    <h4>${data.title}</h4>
                    <p>${data.topic} - ${data.fileType}</p>
                </div>
                <button class="btn-delete" data-id="${docSnap.id}" data-path="${data.storagePath}">Delete</button>
            `;
            filesContainer.appendChild(fileItem);
        });
        
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                if (confirm('Delete this file?')) {
                    const docId = e.target.dataset.id;
                    const storagePath = e.target.dataset.path;
                    
                    try {
                        await deleteDoc(doc(db, 'resources', docId));
                        await deleteObject(ref(storage, storagePath));
                        loadFiles();
                    } catch (error) {
                        alert('Delete failed: ' + error.message);
                    }
                }
            });
        });
    } catch (error) {
        filesContainer.innerHTML = '<p>Error loading files</p>';
    }
}

// api/rename.js
export default function handler(req, res) {
    // CORS biar aman
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    
    let { original, prompt, mode } = req.body;
    if (!original) {
        return res.status(400).json({ error: 'Nama file kosong' });
    }
    
    let jailbreak = prompt || 'default mode';
    let ext = original.split('.').pop();
    let namePart = original.split('.').slice(0, -1).join('.') || original;
    let randomStr = () => Math.random().toString(36).substring(2, 10);
    let timestamp = Date.now().toString(36);
    
    let newName;
    if (mode === 'acak') {
        let prefixes = ['x', 'k', 'v', 'z', 'w'];
        let prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        newName = `${prefix}_${randomStr()}_${namePart.substring(0,10)}.${ext}`;
    } else {
        // custom mode: pengaruh dari prompt jailbreak
        let hash = 0;
        for (let i = 0; i < jailbreak.length; i++) {
            hash = ((hash << 5) - hash) + jailbreak.charCodeAt(i);
            hash |= 0;
        }
        let shortHash = Math.abs(hash).toString(36).substring(0, 6);
        newName = `jb_${shortHash}_${timestamp}.${ext}`;
    }
    
    // Log internal (tersembunyi)
    console.log(`[PROCESS] ${original} -> ${newName}`);
    
    return res.status(200).json({ 
        newName: newName,
        original: original,
        status: 'ok'
    });
}
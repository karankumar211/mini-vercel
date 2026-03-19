import { useState } from 'react'
import './App.css'

function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedLink, setDeployedLink] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleDeploy = async () => {
    // 1. Basic validation
    if (!repoUrl.includes('github.com')) {
      setErrorMsg('Please enter a valid GitHub URL');
      return;
    }
const randomSlug = 'proj-' + Math.random().toString(36).substring(2, 8);
    // 2. Reset states for a new deployment
    setIsDeploying(true);
    setDeployedLink('');
    setErrorMsg('');

    try {
      // 3. The actual network request to your Node server
      const response = await fetch('http://localhost:9000/api/project/deploy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // use same key name backend expects
        body: JSON.stringify({ gitURL: repoUrl, slug : randomSlug }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      const data = await response.json();
      
      // Assuming your backend sends back { url: 'http://mini-vercel...' }
      setDeployedLink(data.url || data.deployedUrl || "Success! Check your S3 Bucket.");
      
    } catch (error) {
      console.error('Deployment Failed:', error);
      setErrorMsg(error.message || 'Something went wrong. Check the console.');
    } finally {
      // 4. Always turn off the loading spinner, even if it failed
      setIsDeploying(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h1>Mini Vercel Dashboard</h1>
      <p>Deploy your React applications directly to AWS S3.</p>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="https://github.com/username/repo-name"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button 
          onClick={handleDeploy} 
          disabled={isDeploying || !repoUrl}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          {isDeploying ? 'Deploying...' : 'Deploy'}
        </button>
      </div>

      {errorMsg && <div style={{ color: 'red', marginBottom: '20px' }}>{errorMsg}</div>}
      
      {deployedLink && (
        <div style={{ padding: '20px', border: '1px solid green', borderRadius: '5px', backgroundColor: '#eaffea' }}>
          <h3>✅ Deployment Successful!</h3>
          <a href={deployedLink} target="_blank" rel="noopener noreferrer">
            {deployedLink}
          </a>
        </div>
      )}
    </div>
  )
}

export default App
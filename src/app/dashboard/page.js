"use client";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Plus, LogOut, Link as LinkIcon, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { processArticle } from "@/lib/gemini";
import ChatWithStash from "@/components/ChatWithStash";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let unsubscribeSnapshot = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);

        // Clean up previous snapshot listener if any
        if (unsubscribeSnapshot) unsubscribeSnapshot();

        // Load links
        const q = query(
          collection(db, "links"),
          where("userId", "==", user.uid),
          orderBy("timestamp", "desc")
        );

        console.log("Stash Debug: Starting links snapshot listener...");
        unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
          console.log("Stash Debug: Snapshot received, items:", snapshot.docs.length);
          setLinks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }, (error) => {
          console.error("Stash Debug Error: Snapshot failed:", error);
        });
      } else {
        setUser(null);
        router.push("/login");
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, [router]);

  const handleAddLink = async (e) => {
    e.preventDefault();
    if (!url) return;
    setIsSubmitting(true);

    try {
      console.log("Stash Debug: handleAddLink started for URL:", url);
      // 1. Fetch content (Simple mock or server action would be better)
      const mockContent = `Link saved: ${url}. This article discussed various trends in technology and design.`;

      // 2. Process with Gemini
      console.log("Stash Debug: Calling processArticle...");
      const aiData = await processArticle(url, mockContent);
      console.log("Stash Debug: AI processing finished. Data:", aiData);

      // 3. Save to Firestore
      console.log("Stash Debug: Attempting Firestore addDoc...");

      const newDocData = {
        userId: user.uid,
        url,
        title: url.split("/").pop() || "New Link",
        summary: aiData?.summary || "Summary pending AI processing...",
        tags: aiData?.tags || ["uncategorized"],
        insight: aiData?.insight || "",
        timestamp: serverTimestamp() // Use server-side time for better sync
      };

      const docRef = await addDoc(collection(db, "links"), newDocData);
      console.log("Stash Debug: Firestore addDoc promise resolved. Doc ID:", docRef.id);

      setUrl("");
    } catch (error) {
      console.error("Stash Debug ERROR at handleAddLink:", error);
      alert(`Error saving to Firestore: ${error.message}`);
    } finally {
      console.log("Stash Debug: handleAddLink cycle completed.");
      setIsSubmitting(false);
    }
  };

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>My Stash</h2>
          <p style={{ color: '#94a3b8' }}>Total: {links.length} items</p>
        </div>
        <button onClick={() => signOut(auth)} className="btn-secondary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </header>

      <section className="submission-box glass">
        <form onSubmit={handleAddLink}>
          <div className="input-group">
            <LinkIcon size={20} className="input-icon" />
            <input
              type="url"
              placeholder="Paste link to stash..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? "Processing..." : "Stash Link"}
            </button>
          </div>
        </form>
      </section>

      <div className="links-grid">
        <AnimatePresence>
          {links.map((link) => (
            <motion.div
              key={link.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="link-card glass glass-card"
            >
              <div className="card-header">
                <Sparkles size={16} style={{ color: '#6366f1' }} />
                <span className="ai-badge">Gemini Analyzed</span>
              </div>
              <h3>{link.title}</h3>
              <p className="summary">{link.summary}</p>
              {link.insight && <div className="insight-box"><strong>Insight:</strong> {link.insight}</div>}
              <div className="tags">
                {link.tags && link.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
              </div>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="visit-link">Visit Source</a>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <ChatWithStash links={links} />

      <style jsx>{`
        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .submission-box {
          padding: 1.5rem;
          margin-bottom: 4rem;
        }
        .input-group {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .input-icon { color: #94a3b8; }
        input {
          flex: 1;
          background: transparent;
          border: none;
          color: white;
          font-size: 1.1rem;
          outline: none;
        }
        .links-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }
        .link-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: #6366f1;
          text-transform: uppercase;
        }
        .summary { font-size: 0.9rem; color: #94a3b8; flex: 1; }
        .insight-box {
          background: rgba(99, 102, 241, 0.05);
          padding: 0.75rem;
          border-radius: 8px;
          border-left: 3px solid #6366f1;
          font-size: 0.85rem;
        }
        .tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .tag { font-size: 0.75rem; color: #a855f7; }
        .visit-link {
          margin-top: 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: #6366f1;
        }
        .visit-link:hover { text-decoration: underline; }
        .loading {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          font-size: 1.5rem;
        }
      `}</style>
    </div>
  );
}

import { useState, type FormEvent, type CSSProperties } from 'react';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        "Hey! I'm your AI meeting copilot. I can help you answer questions, summarize discussions, and organize your thoughts. What would you like help with?",
    },
  ]);

  const [input, setInput] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: trimmedInput,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInput('');
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logo}>✦</div>
          <div>
            <div style={styles.appName}>Meeting Copilot</div>
            <div style={styles.subtitle}>Your personal AI assistant</div>
          </div>
        </div>

        <div style={styles.headerRight}>
          <div style={styles.status}>
            <span style={styles.statusDot} />
            Ready
          </div>
          <button
            style={styles.iconButton}
            title="Settings coming soon"
            type="button"
          >
            ⚙
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.sectionHeading}>
          <span>CONVERSATION</span>
          <span style={styles.messageCount}>
            {messages.length} {messages.length === 1 ? 'message' : 'messages'}
          </span>
        </div>

        <div style={styles.messageList}>
          {messages.map((message) => (
            <div
              key={message.id}
              style={{
                ...styles.messageRow,
                justifyContent:
                  message.role === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {message.role === 'assistant' && (
                <div style={styles.avatar}>✦</div>
              )}

              <div
                style={{
                  ...styles.messageBubble,
                  ...(message.role === 'user'
                    ? styles.userBubble
                    : styles.assistantBubble),
                }}
              >
                <div style={styles.messageLabel}>
                  {message.role === 'user' ? 'YOU' : 'COPILOT'}
                </div>
                <div style={styles.messageText}>{message.content}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.bottomArea}>
          <div style={styles.comingSoon}>
            <span>✧</span>
            Gemini AI and live meeting transcription are coming next.
          </div>

          <form onSubmit={handleSubmit} style={styles.inputForm}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask your copilot anything..."
              style={styles.input}
            />
            <button
              type="submit"
              disabled={!input.trim()}
              style={{
                ...styles.sendButton,
                opacity: input.trim() ? 1 : 0.45,
                cursor: input.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              ↑
            </button>
          </form>

          <div style={styles.footerText}>
            AI can make mistakes. Verify important information.
          </div>
        </div>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    background: '#101114',
    color: '#f5f5f5',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    height: 72,
    padding: '0 26px',
    borderBottom: '1px solid #25262b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    background: '#28243c',
    color: '#b8a4ff',
    display: 'grid',
    placeItems: 'center',
    fontSize: 23,
  },
  appName: {
    fontSize: 15,
    fontWeight: 650,
    letterSpacing: 0.2,
  },
  subtitle: {
    color: '#85858f',
    fontSize: 11,
    marginTop: 3,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    color: '#a4a4ad',
    fontSize: 12,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#55c994',
  },
  iconButton: {
    border: '1px solid #303139',
    background: '#1b1c21',
    color: '#aaaab4',
    width: 32,
    height: 32,
    borderRadius: 9,
    cursor: 'pointer',
    fontSize: 16,
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: 850,
    margin: '0 auto',
    padding: '25px 28px 18px',
    boxSizing: 'border-box',
  },
  sectionHeading: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#85858f',
    fontSize: 10,
    fontWeight: 650,
    letterSpacing: 1.2,
    marginBottom: 22,
  },
  messageCount: {
    fontWeight: 400,
    letterSpacing: 0,
  },
  messageList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    flex: 1,
    overflowY: 'auto',
  },
  messageRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
  },
  avatar: {
    width: 28,
    height: 28,
    flexShrink: 0,
    borderRadius: 9,
    background: '#28243c',
    color: '#b8a4ff',
    display: 'grid',
    placeItems: 'center',
    fontSize: 17,
  },
  messageBubble: {
    maxWidth: '78%',
    padding: '13px 15px',
    borderRadius: 12,
  },
  assistantBubble: {
    background: '#1c1d23',
    border: '1px solid #2b2c34',
    borderTopLeftRadius: 4,
  },
  userBubble: {
    background: '#30284b',
    border: '1px solid #453966',
    borderTopRightRadius: 4,
  },
  messageLabel: {
    color: '#a99bd4',
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 1,
    marginBottom: 7,
  },
  messageText: {
    color: '#e5e5e9',
    fontSize: 13,
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
  },
  bottomArea: {
    paddingTop: 20,
  },
  comingSoon: {
    color: '#92919e',
    fontSize: 11,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  inputForm: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#1b1c22',
    border: '1px solid #34353e',
    borderRadius: 13,
    padding: '7px 8px 7px 15px',
  },
  input: {
    flex: 1,
    minWidth: 0,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#f5f5f5',
    fontSize: 13,
    padding: '9px 0',
  },
  sendButton: {
    width: 34,
    height: 34,
    border: 'none',
    borderRadius: 9,
    background: '#8b72d6',
    color: '#fff',
    fontSize: 21,
    fontWeight: 600,
  },
  footerText: {
    textAlign: 'center',
    color: '#666671',
    fontSize: 10,
    marginTop: 12,
  },
};

export default App;

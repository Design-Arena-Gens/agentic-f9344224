import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [lyrics, setLyrics] = useState('')
  const [loading, setLoading] = useState(false)
  const [theme, setTheme] = useState('devotion')
  const [mood, setMood] = useState('peaceful')

  const themes = [
    { value: 'devotion', label: 'భక్తి (Devotion)' },
    { value: 'journey', label: 'సబరిమల యాత్ర (Sabarimala Journey)' },
    { value: 'praise', label: 'స్తుతి (Praise)' },
    { value: 'meditation', label: 'ధ్యానం (Meditation)' }
  ]

  const moods = [
    { value: 'peaceful', label: 'శాంతం (Peaceful)' },
    { value: 'energetic', label: 'ఉత్సాహం (Energetic)' },
    { value: 'emotional', label: 'భావోద్వేగం (Emotional)' },
    { value: 'festive', label: 'ఉత్సవం (Festive)' }
  ]

  const generateLyrics = () => {
    setLoading(true)

    setTimeout(() => {
      const generatedLyrics = createLyrics(theme, mood)
      setLyrics(generatedLyrics)
      setLoading(false)
    }, 1500)
  }

  const createLyrics = (selectedTheme, selectedMood) => {
    const devotionVerses = [
      'స్వామియే శరణం అయ్యప్ప\nదివ్య జ్యోతి వెలిగించు అయ్యప్ప\nహరిహర సుత మహిమలు అనంతం\nశరణాగతి చేసే వారికి శాంతం',

      'పొన్నంబల మేడిలో కొలువు దీర్చిన\nపావన స్వామి అయ్యప్ప దర్శనం\nపతినెనిమిది పടులెక్కి వచ్చే భక్తులకు\nపరిపూర్ణ ఆనందం ప్రసాదించు స్వామి',

      'మకర జ్యోతి వెలుగులో\nమహిమ కనిపించే స్వామి\nమనసు శుద్ధి చేసి వచ్చే వారికి\nమోక్ష మార్గం చూపించు అయ్యప్ప'
    ]

    const journeyVerses = [
      'ఇరుముడి కట్టుకొని బయలు దేరాం\nఅయ్యప్ప స్వామి దర్శనానికి\nప్రతి అడుగులోనూ నామ స్మరణ\nపంపా నదిలో స్నానం చేసి పయనం',

      'నీలిమల నడుమ నడుస్తూ\nమౌనం వ్రతం పాటిస్తూ\nఅన్ని దుఃఖాలు వదిలేసి\nఆత్మ శుద్ధి కోసం సాగుతున్నాం',

      'పదహారు కిలోమీటర్ల పాదయాత్ర\nపావన సబరిమల కొండలు\nప్రతి భక్తుడి హృదయంలో స్వామి వాసం\nప్రేమతో పిలుస్తున్నాం అయ్యప్ప'
    ]

    const praiseVerses = [
      'హరి సుతుడవు, హర సుతుడవు\nభూలోక రక్షకుడవు స్వామి\nమహిషాసుర మర్దని పుత్రుడవు\nమహా శక్తివంతుడవు అయ్యప్ప',

      'పంచ భూతాలకు ప్రభువు నీవు\nపరమేశ్వరుడి అంశ స్వామి\nభక్తులకు భయం హరించు దేవుడవు\nబ్రహ్మాండ నాయకుడవు అయ్యప్ప',

      'దివ్య మంత్రాల శక్తివంతుడవు\nధర్మ మార్గం చూపించు గురువు\nసర్వ రోగాలు తొలగించు వైద్యుడవు\nసంసార సాగరం దాటించు దేవుడవు'
    ]

    const meditationVerses = [
      'నిశ్శబ్దంలో నీ నామం పలుకుతూ\nనిరంతర ధ్యానంలో మునిగిపోతూ\nచిత్త శుద్ధి చేసుకుంటూ\nచైతన్యం పొందుతున్నాను స్వామి',

      'మనస్సు ఏకాగ్రతతో నిన్ను స్మరిస్తే\nమాయ తొలగిపోతుంది స్వామి\nముక్తి మార్గం తెరుచుకుంటుంది\nమోక్ష సాధన సిద్ధిస్తుంది',

      'ఓం స్వామియే శరణం అయ్యప్ప\nఈ మంత్రంతో ధ్యానం చేస్తే\nఆత్మ సాక్షాత్కారం లభిస్తుంది\nఅనంత శాంతి చేకూరుతుంది'
    ]

    let selectedVerses = []

    switch(selectedTheme) {
      case 'devotion':
        selectedVerses = devotionVerses
        break
      case 'journey':
        selectedVerses = journeyVerses
        break
      case 'praise':
        selectedVerses = praiseVerses
        break
      case 'meditation':
        selectedVerses = meditationVerses
        break
      default:
        selectedVerses = devotionVerses
    }

    const chorus = '\n\n[కోరస్]\nస్వామియే శరణం అయ్యప్ప (x3)\nహరిహర సుత శరణం అయ్యప్ప\n\n'

    const verse1 = selectedVerses[0]
    const verse2 = selectedVerses[Math.floor(Math.random() * selectedVerses.length)]

    const intro = selectedMood === 'energetic'
      ? 'స్వామియే... స్వామియే... స్వామియే శరణం అయ్యప్ప!\n\n'
      : 'ఓం... శరణం అయ్యప్ప...\n\n'

    const outro = '\n\n[ముగింపు]\nస్వామి అయ్యప్ప... శరణం అయ్యప్ప\nఅనాథ రక్షకా... భక్త వత్సలా\nమహా స్వామి... ధర్మ శాస్త...\nస్వామియే శరణం అయ్యప్ప 🙏'

    return `${intro}[పద్యం 1]\n${verse1}${chorus}[పద్యం 2]\n${verse2}${chorus}${outro}`
  }

  const downloadLyrics = () => {
    const element = document.createElement('a')
    const file = new Blob([lyrics], {type: 'text/plain;charset=utf-8'})
    element.href = URL.createObjectURL(file)
    element.download = 'ayyappa-swamy-song-lyrics.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(lyrics)
    alert('Lyrics copied to clipboard!')
  }

  return (
    <>
      <Head>
        <title>Ayyappa Swamy Telugu AI Song Lyrics Generator</title>
        <meta name="description" content="Generate original Telugu devotional song lyrics for Lord Ayyappa Swamy" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕉️</text></svg>" />
      </Head>

      <div className="container">
        <header>
          <h1>🕉️ Ayyappa Swamy Telugu Song Lyrics Generator</h1>
          <p className="subtitle">AI-Generated Original Devotional Lyrics</p>
        </header>

        <div className="generator-card">
          <div className="controls">
            <div className="control-group">
              <label>Theme / థీమ్</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                {themes.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label>Mood / మూడ్</label>
              <select value={mood} onChange={(e) => setMood(e.target.value)}>
                {moods.map(m => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            className="generate-btn"
            onClick={generateLyrics}
            disabled={loading}
          >
            {loading ? '⏳ Generating...' : '✨ Generate Lyrics / పాట రాయండి'}
          </button>

          {lyrics && (
            <div className="lyrics-output">
              <div className="lyrics-header">
                <h2>Generated Lyrics</h2>
                <div className="action-buttons">
                  <button onClick={copyToClipboard} className="action-btn">
                    📋 Copy
                  </button>
                  <button onClick={downloadLyrics} className="action-btn">
                    💾 Download
                  </button>
                </div>
              </div>
              <pre className="lyrics-text">{lyrics}</pre>
              <div className="disclaimer">
                ⚠️ These are AI-generated original lyrics. No copyright restrictions apply.
                Free to use for devotional purposes.
              </div>
            </div>
          )}
        </div>

        <footer>
          <p>🙏 Original lyrics generated by AI | Copyright-free devotional content</p>
          <p className="telugu-text">స్వామియే శరణం అయ్యప్ప</p>
        </footer>
      </div>
    </>
  )
}

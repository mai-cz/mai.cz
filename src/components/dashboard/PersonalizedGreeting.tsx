import { useState, useEffect } from 'react';
import { commonThemeClasses } from '@/lib/theme-colors';

interface PersonalizedGreetingProps {
  user: any;
  lastActivity?: string;
  quickFunctionCount?: number;
}

const PersonalizedGreeting = ({ user, lastActivity, quickFunctionCount }: PersonalizedGreetingProps) => {
  // **RYCHLOST**: Okamžité zobrazení základního pozdravu
  const [greeting, setGreeting] = useState('Dobrý den!');
  const [contextMessage, setContextMessage] = useState('Vítejte v AI platformě Mai.cz');

  useEffect(() => {
    // **RYCHLOST**: Generuj personalizovaný pozdrav na pozadí
    generatePersonalizedGreeting();
  }, [user, lastActivity]);

  const generatePersonalizedGreeting = () => {
    const hour = new Date().getHours();
    const firstName = user?.user_metadata?.first_name || 'Agente';
    
    // Profesionální časové pozdravy
    let timeGreeting = '';
    if (hour < 6) {
      timeGreeting = '🌙 Dobrý večer';
    } else if (hour < 10) {
      timeGreeting = '☀️ Dobré ráno';
    } else if (hour < 12) {
      timeGreeting = '🌅 Dobré dopoledne';
    } else if (hour < 14) {
      timeGreeting = '☀️ Dobrý den';
    } else if (hour < 17) {
      timeGreeting = '🌤️ Dobré odpoledne';
    } else if (hour < 20) {
      timeGreeting = '🌆 Dobrý večer';
    } else if (hour < 22) {
      timeGreeting = '🌃 Dobrý večer';
    } else {
      timeGreeting = '🌙 Dobrý večer';
    }

    setGreeting(`${timeGreeting}, ${firstName}!`);

    // Humorné a hřejivé vtipky z pracovního prostředí
    generateFunContextMessage();
  };

  const generateFunContextMessage = () => {
    // 20 humorných a hřejivých vtipků z pracovního prostředí
    const funMessages = [
      'AI je jako dobrá káva - bez ní to prostě nejde! ☕',
      'Konečně můžete říct "AI to udělej" místo "Excel to udělej" 😄',
      'Roboti neberou dovolenou ani sick days - ideální kolega! 🤖',
      'AI neukradne váš jogurt z ledničky... zatím 🥄',
      'Umělá inteligence > přirozená prokrastinace 📚',
      'AI vám pomůže být produktivní i po třetí kávě ☕☕☕',
      'Konečně technologie, která nechápe sarkasmus - perfektní! 😏',
      'AI: Protože někdy potřebujete kolegu, který nepije vaši kávu ☕',
      'Meeting s AI trvá 2 minuty, ne 2 hodiny - konečně! ⏰',
      'AI neposílá "můžeme si zavolat?" v 17:59 🕕',
      'Vaše AI nekomentuje, co jíte k obědu (na rozdíl od kolegů) 🥗',
      'AI rozumí vašim deadlinům lépe než váš šéf 📅',
      'Konečně asistent, který neřekne "to není v mé náplni" 💼',
      'AI pracuje i v pátek odpoledne bez zbytečných povzdechů 💪',
      'Umělá inteligence - přirozeně chytrá, na rozdíl od některých kolegů 🧠',
      'AI vám nepoví o svém víkendu 10 minut u kávovaru ☕',
      'Konečně někdo, kdo čísti vaše myšlenky... bez creepy pocitu 🔮',
      'AI: Protože Excel už nestačí na vaše geniální nápady 📊',
      'Vaše AI má lepší náladu než vy po pondělním ranním meetingu 😊',
      'AI neztratí váš súbor... na rozdíl od cloudového úložiště 💾'
    ];

    // Náhodný výběr vtipku
    const selectedMessage = funMessages[Math.floor(Math.random() * funMessages.length)];
    setContextMessage(selectedMessage);
  };

  return (
    <div className="text-center">
      <h2 className={`text-2xl font-bold ${commonThemeClasses.headingPrimary} mb-3`}>
        {greeting}
      </h2>
      <p className={`${commonThemeClasses.textMuted} text-base leading-relaxed max-w-2xl mx-auto`}>
        {contextMessage}
      </p>
    </div>
  );
};

export default PersonalizedGreeting; 
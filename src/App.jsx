import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SCENARIOS = [
  {
    id: 1,
    month: "September",
    year: "Year 1",
    title: "Your First Paycheck",
    situation: `You just got your first TA stipend paycheck — $1,100 for the month. You open the pay stub and notice deductions you didn't expect:\n\n• Federal income tax: $88\n• Social Security: $68.20\n• Medicare: $15.95\n\nYour Indian friend Rahul says "that's just how it works here." Your American classmate says "yep, normal." But something feels off — you remember reading something about F1 students and taxes.`,
    context: "Your annual stipend is $13,200. At this rate, you'll lose $1,009 to Social Security and Medicare this year.",
    choices: [
      {
        text: "It's normal. Everyone pays these taxes — ignore it.",
        outcome: "You accept it. Over the year you lose $1,009 to FICA taxes you were never legally required to pay. This money is gone — FICA refunds are hard to claim after the year ends.",
        moneyEffect: -1009,
        stressEffect: 0,
        correct: false,
        principle: "F1 students on valid status are exempt from FICA taxes (Social Security 6.2% + Medicare 1.45%) for their first 5 calendar years in the US. This is IRS law, not optional. Always check your first paycheck — employers make this mistake frequently."
      },
      {
        text: "Go to the international student office and ask about F1 tax rules.",
        outcome: "The advisor confirms: F1 students are FICA-exempt. She gives you a form to submit to Payroll. Within two weeks, FICA stops being deducted — and you get a partial refund for September. You save $926 for the rest of the year.",
        moneyEffect: 926,
        stressEffect: -5,
        correct: true,
        principle: "F1 students on valid status are exempt from FICA taxes (Social Security 6.2% + Medicare 1.45%) for their first 5 calendar years in the US. Your university Payroll or HR department can fix this — but you have to ask. They won't catch it automatically."
      },
      {
        text: "Email Payroll directly saying you're an F1 student and shouldn't pay FICA.",
        outcome: "Payroll confirms your exemption immediately and stops the deduction. You also get September's FICA refunded. You save $1,009 for the year. Direct and efficient.",
        moneyEffect: 1009,
        stressEffect: 0,
        correct: true,
        principle: "F1 students on valid status are exempt from FICA taxes (Social Security 6.2% + Medicare 1.45%) for their first 5 calendar years in the US. A simple email with your visa status is often enough — employers are legally required to stop withholding once notified."
      }
    ]
  },
  {
    id: 2,
    month: "January",
    year: "Year 2",
    title: "Tax Season Begins — Which Software?",
    situation: `Your W-2 arrives. Tax season is here. In your WhatsApp group for Indian students, advice is flying:\n\n• "Use TurboTax — it's so easy, I did mine in 20 minutes!"\n• "H&R Block is fine too"\n• "I just copied what my roommate did last year"\n\nYou start typing your name into TurboTax. It asks: "Will you file as Single?" You click yes and keep going. Everything looks straightforward.`,
    context: "You earned $13,200 from your TA stipend. This is your first tax return in the US.",
    choices: [
      {
        text: "Keep going with TurboTax — everyone in the group uses it.",
        outcome: "You file a Form 1040 — the resident tax return. As an F1 student in your first 5 years, you are legally a non-resident alien. Filing 1040 instead of 1040-NR is an incorrect filing. The IRS may flag it, and you may owe penalties. You also missed treaty benefits.",
        moneyEffect: -300,
        stressEffect: 20,
        correct: false,
        principle: "TurboTax and H&R Block are designed for US residents and file Form 1040. F1 students in their first 5 years are non-resident aliens for tax purposes and must file Form 1040-NR. These are completely different forms with different rules. Using the wrong one is a federal filing error."
      },
      {
        text: "Google 'F1 student tax return' before doing anything.",
        outcome: "You find that F1 students must file 1040-NR, not 1040. TurboTax doesn't support 1040-NR. You find Sprintax — the most common tool for international students — and use that instead. Correct form, correct filing.",
        moneyEffect: -35,
        stressEffect: 0,
        correct: true,
        principle: "A 10-minute Google search before starting taxes saves enormous trouble. F1 students file Form 1040-NR (Non-Resident Alien). Tools that support this: Sprintax (~$35), Glacier Tax Prep (often free through your university), or your university's VITA program. Always check which tool your university recommends — many offer free access."
      },
      {
        text: "Ask your university's international student office if they offer free tax help.",
        outcome: "Yes — your university offers free Sprintax licenses to all international students, and hosts a VITA tax clinic in February. You file 1040-NR correctly, for free, with someone reviewing it. Best outcome.",
        moneyEffect: 0,
        stressEffect: -10,
        correct: true,
        principle: "Most US universities offer free tax filing resources specifically for international students — Sprintax licenses, Glacier Tax Prep access, or VITA (Volunteer Income Tax Assistance) clinics staffed by trained volunteers. Check your international student office website every January. This is the single most underused resource for F1 students."
      }
    ]
  },
  {
    id: 3,
    month: "February",
    year: "Year 2",
    title: "The India-US Tax Treaty",
    situation: `While filing with Sprintax, it asks: "Do you want to claim tax treaty benefits?"\n\nIt explains that under Article 21 of the India-US Tax Treaty, students from India can exempt up to $5,000 of wages from US federal income tax each year.\n\nYou pause. This sounds too good. Your taxable stipend is $13,200. Exempting $5,000 would reduce your federal tax from ~$528 to ~$328. That's $200 back.\n\nBut you're nervous — what if it's wrong? What if it triggers an audit?`,
    context: "The treaty benefit is completely legal. Tens of thousands of Indian students claim it every year. The IRS knows about it — it's in the tax code.",
    choices: [
      {
        text: "Skip it — seems complicated and risky. Just pay the full tax.",
        outcome: "You leave $200 on the table. Multiplied over 4-5 years of grad school, that's $800–$1,000 you overpaid the IRS. The treaty benefit was yours by law.",
        moneyEffect: -200,
        stressEffect: -5,
        correct: false,
        principle: "Tax treaties are legally binding agreements between governments. Claiming the India-US treaty benefit (Article 21, up to $5,000 exemption) is not a gray area — it is explicitly written into US tax law. Thousands of Indian students claim it every year. Fear of doing something legal costs money."
      },
      {
        text: "Claim the $5,000 treaty exemption on your federal return.",
        outcome: "You claim the exemption correctly using Sprintax, which handles the paperwork (Form 8833 isn't required for this treaty). Your federal tax drops by $200. Completely legal, correctly filed.",
        moneyEffect: 200,
        stressEffect: 0,
        correct: true,
        principle: "Article 21 of the India-US Tax Treaty exempts up to $5,000 of wages for Indian students on F1 visas. It applies to federal taxes only — most states do not honor this treaty and you must pay state tax on the full amount. This benefit is available every year for the duration of your studies."
      },
      {
        text: "Claim it on both your federal AND state return — double the savings.",
        outcome: "Federal: correct and legal. State: incorrect. Most US states do not honor the India-US tax treaty. Your state return is wrong. When the state catches it (often 1-2 years later), you owe back taxes plus interest.",
        moneyEffect: -150,
        stressEffect: 25,
        correct: false,
        principle: "The India-US tax treaty applies to FEDERAL taxes only. States have their own tax laws and most do not recognize federal tax treaties. California, New York, and most other states require you to pay state tax on the full income amount. Always check your specific state's rules."
      }
    ]
  },
  {
    id: 4,
    month: "April",
    year: "Year 2",
    title: "Form 8843 — The Form Nobody Told You About",
    situation: `You filed your tax return. But Sprintax keeps asking about something called Form 8843.\n\n"I already filed my taxes," you tell your friend Divya.\n\n"Oh, 8843 is separate," she says. "You have to file it even if you had no income your first year. Even dependents have to file it. It's how you tell the IRS you're a non-resident."\n\nYou remember — your first semester, you had no income at all. That was last year. Did you need to file something then?`,
    context: "Form 8843 must be filed by ALL F1 students every year — even if you earned zero dollars. Deadline: June 15th if you had no income, April 15th if you did.",
    choices: [
      {
        text: "I had no income that first semester — I don't need to file anything.",
        outcome: "Wrong. Form 8843 is required every year regardless of income. It establishes your non-resident alien status and is used to calculate the Substantial Presence Test that determines your residency for tax purposes. Missing it creates gaps in your record.",
        moneyEffect: 0,
        stressEffect: 15,
        correct: false,
        principle: "Form 8843 is required for ALL F1 students every year, even with zero income. It is not a tax return — it's a 'statement' that tells the IRS you are exempt from the Substantial Presence Test (which would otherwise make you a tax resident). File it separately, mailed to the IRS, even if you file no other forms. Many students never learn this."
      },
      {
        text: "File Form 8843 for the current year now, and file a late 8843 for last year too.",
        outcome: "Smart. You file both years. The late filing has no penalty (Form 8843 has no penalty for late filing, though it's best done on time). Your record is now complete. You're in good standing.",
        moneyEffect: 0,
        stressEffect: -5,
        correct: true,
        principle: "Form 8843 has no monetary penalty for late filing — but it should still be filed as soon as you realize you missed it. It protects your non-resident status and creates a paper trail. If you ever apply for a green card or citizenship, a clean tax record matters. File for every year you were on F1 status, even retroactively."
      },
      {
        text: "File Form 8843 this year and ignore last year — it was just one semester.",
        outcome: "You file for the current year, which is correct. The gap from last year isn't catastrophic — there's no monetary penalty — but it creates an incomplete record. If you ever need to prove your tax history (green card, naturalization), missing years can require explanation.",
        moneyEffect: 0,
        stressEffect: 5,
        correct: false,
        principle: "Every year on F1 status should have a Form 8843 on file. It takes 10 minutes to fill out and costs nothing to mail. Think of it as signing a register every year that says 'I was here, I was a student, I was a non-resident.' The cumulative record matters for immigration purposes down the line."
      }
    ]
  },
  {
    id: 5,
    month: "June",
    year: "Year 3",
    title: "OPT Starts — Everything Changes",
    situation: `Congratulations — you graduated and your OPT (Optional Practical Training) begins. You have a job offer at $72,000/year in California.\n\nYour colleague mentions: "Now that you're working, you should probably switch to TurboTax like the rest of us."\n\nYou also get a question on your first day of work: your employer asks you to fill out a W-4. Your friend says "just put 0 allowances, that's what everyone does."`,
    context: "OPT is still F1 status. Your tax situation has changed significantly — higher income, possible FICA issues again, and a new state.",
    choices: [
      {
        text: "Switch to TurboTax now that you have a 'real job' — you're basically a resident now.",
        outcome: "You are still an F1 student on OPT. Unless you've passed the Substantial Presence Test (typically requires being in the US as a resident for 5 years), you are still a non-resident alien. Filing 1040 instead of 1040-NR is still a filing error. The income level doesn't change your status.",
        moneyEffect: -400,
        stressEffect: 20,
        correct: false,
        principle: "OPT is part of your F1 student visa status. You remain a non-resident alien for tax purposes until you pass the Substantial Presence Test — which counts days present in the US across specific visa categories. Most students don't become tax residents until year 6 or later. Higher income does not change your residency status."
      },
      {
        text: "Check with a tax professional who specializes in international students before filing.",
        outcome: "Smart move. At $72,000, the stakes are higher. A CPA familiar with F1/OPT taxes confirms: still non-resident, still 1040-NR, FICA exempt, and you may still claim the treaty benefit. They also flag that you should check your employer withheld FICA — again. You save approximately $1,100 in FICA and file correctly.",
        moneyEffect: 850,
        stressEffect: -10,
        correct: true,
        principle: "As income grows, professional tax advice becomes cost-effective. A CPA specializing in international students typically charges $150–$300 for a return — worth it at higher incomes. They will check FICA exemption, treaty eligibility, state treatment, and flag common OPT-period errors. Find one through your university's recommendations or the ISSS office."
      },
      {
        text: "Continue using Sprintax but update your income — same rules apply.",
        outcome: "Correct instinct. Sprintax handles OPT income correctly, applies the treaty if eligible, and files 1040-NR. The only thing to double-check: your employer may have started withholding FICA again (common mistake when students switch from stipend to salary payroll systems). Check your first paycheck carefully.",
        moneyEffect: 200,
        stressEffect: 0,
        correct: true,
        principle: "OPT changes your income but not your tax filing category. Continue using tools designed for non-resident aliens (Sprintax, Glacier, etc.) and file 1040-NR. The most common OPT tax mistake: employers restart FICA withholding when you move to the salaried payroll system. Check your first OPT paycheck immediately."
      }
    ]
  }
];

const TIPS = [
  "File Form 8843 every year — even with zero income. It's free and takes 10 minutes.",
  "Check your first paycheck for FICA deductions. F1 students are exempt.",
  "Never use TurboTax or H&R Block as an F1 student — they file the wrong form.",
  "The India-US tax treaty can save you $200+/year on federal taxes. It's legal. Claim it.",
  "Your university likely offers free Sprintax licenses or VITA clinics. Check every January.",
  "OPT is still F1 status — you're still a non-resident alien for tax purposes.",
  "Most states don't honor the India-US treaty — pay state tax on full income.",
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function WelcomeScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl text-center">
        <div className="text-6xl mb-4">🎓</div>
        <h1 className="text-4xl font-bold text-blue-400 mb-1">F1 Tax Filing</h1>
        <p className="text-slate-400 text-lg mb-2">A survival guide for Indian students in the US</p>
        <div className="inline-block bg-amber-900/40 border border-amber-600/40 rounded-lg px-4 py-2 mb-8">
          <p className="text-amber-300 text-sm">⚠️ Most F1 students overpay $500–$2,000 in taxes every year — simply by not knowing the rules.</p>
        </div>

        <p className="text-slate-300 mb-3 leading-relaxed">
          You'll navigate 5 real situations that Indian F1 students face — from your first paycheck to OPT.
          Every decision has real financial consequences.
        </p>
        <p className="text-slate-400 text-sm mb-8">
          5 scenarios · real money at stake · principles you'll actually remember
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8 text-center">
          {["FICA Exemption", "1040-NR vs 1040", "India-US Treaty"].map(t => (
            <div key={t} className="bg-slate-800 rounded-lg p-3 text-xs text-slate-400">{t}</div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors text-lg"
        >
          Start →
        </button>
        <p className="text-slate-600 text-xs mt-3">For educational purposes. Always consult a tax professional for your specific situation.</p>
      </div>
    </div>
  );
}

function ScenarioScreen({ scenario, onChoice, scenarioIndex, total }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (i) => {
    setSelected(i);
    setTimeout(() => {
      onChoice(scenario.choices[i]);
      setSelected(null);
    }, 150);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <span className="text-blue-400 text-sm font-semibold">{scenario.month}, {scenario.year}</span>
            <div className="text-slate-500 text-xs">Scenario {scenarioIndex + 1} of {total}</div>
          </div>
          <div className="text-right text-xs text-slate-500">
            🎓 Indian Student · F1 Visa
          </div>
        </div>

        {/* Progress */}
        <div className="h-1.5 bg-slate-800 rounded-full mb-6">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${((scenarioIndex + 1) / total) * 100}%` }}
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-5">{scenario.title}</h2>

        {/* Situation */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-4">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Your situation</div>
          {scenario.situation.split('\n').map((line, i) => (
            <p key={i} className={`${line.startsWith('•') ? 'ml-3 text-slate-300' : 'text-slate-200'} text-sm leading-relaxed mb-1`}>
              {line}
            </p>
          ))}
        </div>

        {/* Context box */}
        <div className="bg-blue-950/50 border border-blue-800/50 rounded-xl p-4 mb-6">
          <div className="text-xs text-blue-400 uppercase tracking-wider mb-1">Context</div>
          <p className="text-blue-200 text-sm">{scenario.context}</p>
        </div>

        {/* Choices */}
        <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">What do you do?</div>
        <div className="space-y-3">
          {scenario.choices.map((choice, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full text-left p-4 border rounded-xl transition-all duration-150 group
                ${selected === i
                  ? 'border-blue-400 bg-blue-900/30'
                  : 'border-slate-700 bg-slate-900 hover:border-blue-500 hover:bg-slate-800'
                }`}
            >
              <div className="flex gap-3 items-start">
                <span className="text-blue-500 font-bold text-sm shrink-0 mt-0.5">
                  {String.fromCharCode(65 + i)}.
                </span>
                <span className="text-slate-200 text-sm leading-relaxed">{choice.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultScreen({ choice, onNext, isLast }) {
  const positive = choice.moneyEffect > 0;
  const neutral = choice.moneyEffect === 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full">

        {/* Outcome header */}
        <div className={`text-center mb-6 p-4 rounded-xl border ${
          choice.correct
            ? 'bg-green-950/50 border-green-700'
            : 'bg-red-950/50 border-red-800'
        }`}>
          <div className="text-3xl mb-2">{choice.correct ? '✅' : '❌'}</div>
          <div className={`font-bold text-lg ${choice.correct ? 'text-green-400' : 'text-red-400'}`}>
            {choice.correct ? 'Good choice' : 'Common mistake'}
          </div>
        </div>

        {/* What happened */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-4">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">What happened</div>
          <p className="text-slate-200 text-sm leading-relaxed">{choice.outcome}</p>
        </div>

        {/* Money effect */}
        {!neutral && (
          <div className={`rounded-xl p-4 mb-4 border ${
            positive
              ? 'bg-green-950/40 border-green-700/50'
              : 'bg-red-950/40 border-red-800/50'
          }`}>
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Financial impact</div>
            <div className={`text-2xl font-bold ${positive ? 'text-green-400' : 'text-red-400'}`}>
              {positive ? '+' : ''}${Math.abs(choice.moneyEffect).toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {positive ? 'saved or recovered' : 'lost or overpaid'}
            </div>
          </div>
        )}

        {/* Principle */}
        <div className="border-l-4 border-blue-500 pl-4 py-2 bg-slate-900 rounded-r-xl pr-4 mb-8">
          <div className="text-xs text-blue-400 uppercase tracking-wider mb-2">💡 The principle</div>
          <p className="text-blue-100 text-sm leading-relaxed">{choice.principle}</p>
        </div>

        <button
          onClick={onNext}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors"
        >
          {isLast ? 'See your summary →' : 'Next scenario →'}
        </button>
      </div>
    </div>
  );
}

function OutcomeScreen({ history, onRestart }) {
  const totalMoney = history.reduce((sum, c) => sum + c.moneyEffect, 0);
  const correctCount = history.filter(c => c.correct).length;
  const total = history.length;

  let verdict = "";
  let emoji = "";
  if (correctCount === total) {
    verdict = "Perfect score. You knew — or found — the right answer every time. Your tax filing will save you thousands over your degree.";
    emoji = "🏆";
  } else if (correctCount >= total * 0.6) {
    verdict = "Solid. You got the major ones right. Review the mistakes carefully — even one wrong choice can cost hundreds per year.";
    emoji = "👍";
  } else {
    verdict = "This is exactly why this simulator exists. The US tax system was not designed with F1 students in mind — but the rules are there, and knowing them is money.";
    emoji = "📚";
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-xl mx-auto pt-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{emoji}</div>
          <h2 className="text-3xl font-bold text-blue-400 mb-1">Your Tax Summary</h2>
          <p className="text-slate-400 text-sm">F1 Student · Indian National · US University</p>
        </div>

        {/* Score */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-xs text-slate-500 mb-1">Correct decisions</div>
            <div className="text-3xl font-bold text-white">{correctCount}/{total}</div>
          </div>
          <div className={`border rounded-xl p-4 text-center ${
            totalMoney >= 0
              ? 'bg-green-950/40 border-green-700/50'
              : 'bg-red-950/40 border-red-800/50'
          }`}>
            <div className="text-xs text-slate-400 mb-1">Net financial impact</div>
            <div className={`text-3xl font-bold ${totalMoney >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalMoney >= 0 ? '+' : ''}${totalMoney.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Verdict */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-6">
          <p className="text-slate-200 leading-relaxed text-sm">{verdict}</p>
        </div>

        {/* Key rules to remember */}
        <div className="mb-6">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">The 7 rules to remember</div>
          <div className="space-y-2">
            {TIPS.map((tip, i) => (
              <div key={i} className="flex gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3">
                <span className="text-blue-400 text-xs font-bold shrink-0 mt-0.5">{i + 1}.</span>
                <p className="text-slate-300 text-xs leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div className="bg-blue-950/30 border border-blue-800/30 rounded-xl p-4 mb-6">
          <div className="text-xs text-blue-400 uppercase tracking-wider mb-2">Where to get help</div>
          <div className="space-y-1 text-xs text-slate-300">
            <p>• <span className="text-white">Your university's ISSS office</span> — first stop, always free</p>
            <p>• <span className="text-white">Sprintax.com</span> — most common 1040-NR tool (~$35, often free via university)</p>
            <p>• <span className="text-white">Glacier Tax Prep</span> — often provided free by universities</p>
            <p>• <span className="text-white">VITA clinics</span> — free IRS-trained volunteers, available Feb–April</p>
            <p>• <span className="text-white">IRS Publication 519</span> — US Tax Guide for Aliens (the official source)</p>
          </div>
        </div>

        <p className="text-slate-600 text-xs text-center mb-4">
          This simulator is for educational purposes only. Tax laws change. Always verify with a qualified tax professional.
        </p>

        <button
          onClick={onRestart}
          className="w-full py-3 border border-slate-700 hover:border-blue-500 text-slate-400 hover:text-blue-400 rounded-xl transition-colors text-sm"
        >
          Play again →
        </button>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function F1TaxSim() {
  const [screen, setScreen] = useState("welcome"); // welcome | scenario | result | outcome
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [lastChoice, setLastChoice] = useState(null);
  const [history, setHistory] = useState([]);

  const handleChoice = (choice) => {
    setLastChoice(choice);
    setHistory(prev => [...prev, choice]);
    setScreen("result");
  };

  const handleNext = () => {
    if (scenarioIndex + 1 >= SCENARIOS.length) {
      setScreen("outcome");
    } else {
      setScenarioIndex(i => i + 1);
      setScreen("scenario");
    }
  };

  const restart = () => {
    setScreen("welcome");
    setScenarioIndex(0);
    setLastChoice(null);
    setHistory([]);
  };

  if (screen === "welcome") return <WelcomeScreen onStart={() => setScreen("scenario")} />;
  if (screen === "scenario") return (
    <ScenarioScreen
      scenario={SCENARIOS[scenarioIndex]}
      onChoice={handleChoice}
      scenarioIndex={scenarioIndex}
      total={SCENARIOS.length}
    />
  );
  if (screen === "result") return (
    <ResultScreen
      choice={lastChoice}
      onNext={handleNext}
      isLast={scenarioIndex + 1 >= SCENARIOS.length}
    />
  );
  if (screen === "outcome") return <OutcomeScreen history={history} onRestart={restart} />;
}

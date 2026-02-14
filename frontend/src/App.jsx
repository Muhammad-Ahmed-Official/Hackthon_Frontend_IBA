import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, RotateCcw, Volume2 } from 'lucide-react';
import { Button } from './components/button';
import './App.css';

const characterImages = {
  saleem: "img8.png",
  ahmed: "img10.png",
  raza: "img4.png",
  jameel: "img9.png"
};

const sceneBackgrounds = {
  main: "img12.png",
  alternate: "img5.png"
};

const storyData = {
  title: "The Rickshaw Accident",
  scenario: "Late afternoon on Shahrah-e-Faisal near Karachi Airport. Rush hour traffic. Hot and humid. A rickshaw and a car have collided, both drivers blaming each other. Horns honking, crowd gathering. Traffic police known to ask for bribe. Everyone wants this over fast but for different reasons.",
  turns: [
    {
      turn: 1,
      speaker: "Saleem",
      character: "saleem",
      narration: "Saleem, the rickshaw driver, is the most likely to break the silence. He's younger, more immediately affected, and likely feels more vulnerable facing the car driver and potential police scrutiny. He lets out a frustrated yell, immediately launching into a defense of his driving.",
      dialogue: "Arre yaar! What was *that*?! He just came, *zoom*, like this! I was indicating left, clear signal! Look, my rickshaw, barely a scratch! His… his car, it's a *BMW* bhai, still he's making a scene! I have a family to feed, you know? Five mouths! This is my livelihood! Police will come, they'll take everything, bribe-kharich… just leave it, leave it, please! It was a small thing, a little *dhakka* only!"
    },
    {
      turn: 2,
      speaker: "Ahmed Malik",
      character: "ahmed",
      narration: "Ahmed Malik, the BMW driver, bristles at Saleem's dismissal of the incident as a 'little *dhakka*'. He's a man used to control and isn't accustomed to being spoken over, especially by someone he perceives as lower class. He steps forward, smoothing his expensive suit, a vein throbbing in his temple.",
      dialogue: "A *dhakka*?! Are you suggesting this… this inconvenience is merely a 'little bump'?! Look at my car! This is a BMW, not some *chappar bandi*! And frankly, I haven't the time for this nonsense. I have a flight to catch, a crucial meeting in Dubai. Your 'five mouths' are hardly my concern when *my* schedule is being ruined! Call the police, yes, but ensure this is resolved swiftly. And no, I will *not* be paying for your recklessness. Understand?"
    },
    {
      turn: 3,
      speaker: "Constable Raza",
      character: "raza",
      narration: "The escalating argument draws the attention of Constable Raza, a weary-looking policeman already anticipating a long evening. He pushes his way through the gathering crowd, wiping sweat from his brow. He sizes up the situation – a damaged BMW and a battered rickshaw – and immediately calculates the potential 'kharich' (bribe) from both sides.",
      dialogue: "Acha, acha, bas karo, bas karo! Enough with the shouting. Dubai walay sahab, and rickshaw bhai, both calm down. It's hot, everyone's stressed. Let's not make it worse.\n\nLook, a little damage, happens in Karachi, right? Saleem bhai, show me your license. Sahab, yours too. We'll write a *report*, sort it out quickly. Just… a small facilitation fee to speed things along, you understand? Time is money for everyone. Let's be reasonable, yeah?"
    },
    {
      turn: 4,
      speaker: "Ahmed Malik",
      character: "ahmed",
      narration: "Ahmed Malik's face hardens. He's clearly not used to being spoken to like this, even by a police officer. The 'facilitation fee' is a blatant request for a bribe, and while frustrating, it also confirms his suspicions about Karachi.",
      dialogue: "'Facilitation fee'?! Is that what you call a bribe these days, Constable? How… *convenient*. Very well. Consider it a contribution to the Karachi Police Welfare Fund. But make it quick. And ensure this report doesn't reflect any… blame on my end. My company will be handling any further claims.\n\nHonestly, the audacity! A *rickshaw* causing damage to a BMW and *I'm* the one being asked for money? This is precisely the sort of inefficiency I hoped to escape in Dubai. Just… get it done. My flight boards in two hours."
    },
    {
      turn: 5,
      speaker: "Saleem",
      character: "saleem",
      narration: "Saleem, simmering with resentment at Malik's condescension and the blatant bribe, feels a surge of desperation. He knows arguing will get him nowhere, but the injustice stings. He decides to play on Malik's anxiety about his flight.",
      dialogue: "Arre, sahab, please! Dubai… Dubai is far! My family is *here*, yaar. Two hours you have, but what about my two days lost if police take my rickshaw? This 'facilitation fee'… it's all my earning, bhai! Look, a little dent, that's all. I'll get it fixed, *slowly*. Just let me go, please. Your BMW is fine, really! Don't ruin a poor man's life for a little scratch, sahab. Allah khair kare, please, just let it go."
    },
    {
      turn: 6,
      speaker: "Uncle Jameel",
      character: "jameel",
      narration: "A voice cuts through the escalating tension. Uncle Jameel, a tea vendor who has been silently observing the scene with a practiced eye, steps forward, balancing a tray laden with steaming glasses. He's a fixture on Shahrah-e-Faisal, a witness to countless such dramas.",
      dialogue: "Aray, aray, aray! What is this tamasha, huh? Dubaiwala sahab, so much anger for a little *ding*! And Saleem bhai, always crying, always! Listen here, both of you. This is Karachi, not Switzerland.\n\nSahab, you think money buys everything? It buys a BMW, yes, but not *izzat*. And Saleem bhai, you drive like a… a *bewakoof* sometimes!\n\nConstable Raza, *tum toh bhaijaan ho mere* – I know someone in the police, you know? – don't let this escalate. A little chai will calm everyone. *Chai pilao, chai pilao!* And sahab, a small something for Saleem bhai's repairs, what's the harm? Allah khair kare, everyone needs to eat, you see?"
    },
    {
      turn: 7,
      speaker: "Constable Raza",
      character: "raza",
      narration: "Constable Raza, sensing the situation slipping towards a more complex negotiation – and potentially, a loss of control – attempts to steer things back to a transactional solution.",
      dialogue: "Uncle Jameel bhai, *aap toh baray hain*! Chai is a good idea, a very good idea. Calms the nerves, you know? Sahab, you're right, time *is* money. And Saleem bhai… look, a little something for the repairs, from the sahab's kindness, and we all move on.\n\nSee, this is Karachi. We solve things *milkar*. A small contribution, a little understanding… everyone goes home happy. And *my* chai will be extra sweet today, Inshallah. Let's not make this a *bardabaad* of everyone's evening, yeah?"
    },
    {
      turn: 8,
      speaker: "Ahmed Malik",
      character: "ahmed",
      narration: "Ahmed Malik's jaw tightens. He's clearly exasperated by the entire situation, and Uncle Jameel's talk of 'izzat' and the suggestion of paying for repairs feels like a further erosion of his control.",
      dialogue: "'Milkar'? You expect me to *contribute* to the damage caused by this man's negligence under the guise of 'understanding'? Absolutely not. Constable, expedite the report. Uncle Jameel, with all due respect, my 'izzat' is perfectly intact. It's my *time* being wasted.\n\nAnd as for chai… I'd rather drink sewage. Just get this sorted. My flight. Two hours. Do I need to call someone higher up to facilitate *this* facilitation?"
    },
    {
      turn: 9,
      speaker: "Saleem",
      character: "saleem",
      narration: "Saleem, stung by Ahmed Malik's dismissive arrogance and desperate to salvage his livelihood, finds a surge of defiance. He's tired of being the one to apologize, the one to suffer in silence.",
      dialogue: "Arre, sahab! Sewage?! You'll drink sewage before helping a poor man? Allah kay naam pe, what kind of talk is this? Two hours, you say? My whole life feels like two hours lost already, bhai! This report… it will take days, weeks! My family… they need to eat *today*!\n\nUncle Jameel is right, sahab. Izzat is more than money. A little help, that's all I ask. Just a little! Don't be so… *zameen se bagura*! Please, yaar, have some mercy!"
    },
    {
      turn: 10,
      speaker: "Uncle Jameel",
      character: "jameel",
      narration: "Uncle Jameel, visibly exasperated by Ahmed Malik's harshness and Saleem's desperation, steps between them, raising his hands in a placating gesture.",
      dialogue: "Aray, aray, aray! Sewage?! *Astaghfirullah*! This Dubaiwala sahab, truly! No *shukriya*, no *adaab*. Just arrogance! Saleem bhai, don't cry, *beta*. He's a stone heart, this one.\n\nConstable Raza, *sun lo*! This man is making a *beizzati* of us all! Someone in my *khaandaan* is a DSP, you know? I can make things… difficult.\n\nSahab, listen to an old man! A little kindness, a little *duaa*… it goes a long way. Don't be so *kanjoos*! Just a small amount for the rickshaw, and everyone can go home. *Bas karo* this drama!"
    },
    {
      turn: 11,
      speaker: "Constable Raza",
      character: "raza",
      narration: "Constable Raza feels the situation escalating rapidly. Uncle Jameel's veiled threat and Ahmed Malik's continued refusal to cooperate are making his 'easy chai and contribution' plan crumble.",
      dialogue: "Uff… *ya Allah*. Okay, okay! Sahab, Uncle Jameel is right, a little *duaa* is good. Look, 5000 rupees. That's it. For Saleem bhai's repairs. Consider it… a goodwill gesture for Karachi. And Saleem bhai, get your rickshaw fixed, drive carefully!\n\nUncle Jameel, *aap ki baat sar aankhon pe*. I'll handle the report, no blame on anyone. Now, everyone calm down before *I* need chai. And sahab… please, my evening is getting *bardabaad* too."
    }
  ],
  conclusion: "The 5000 rupees changed hands, a crumpled offering passed from Ahmed Malik to Saleem, then swiftly diverted to Constable Raza's palm. Saleem, relief washing over his face, began to assess the damage to his rickshaw, already mentally calculating repair costs. Uncle Jameel, satisfied with the 'resolution', puffed out his chest, a small victory for Karachi pragmatism. Ahmed Malik, fuming internally, tossed a curt nod towards Raza and hurried towards the airport, muttering about wasted time and the indignity of it all. Constable Raza, already envisioning his extra-sweet chai, waved them on, restoring a semblance of order to the chaotic Shahrah-e-Faisal. The traffic began to flow again, horns fading into the city's relentless hum. It wasn't justice, not exactly. It was Karachi. And the evening, though slightly *bardabaad* for some, would continue, as it always did."
};

const characterColors = {
  saleem: { bg: "from-amber-500 to-orange-600", text: "text-amber-900", bubble: "bg-amber-50 border-amber-300" },
  ahmed: { bg: "from-blue-600 to-indigo-700", text: "text-blue-900", bubble: "bg-blue-50 border-blue-300" },
  raza: { bg: "from-slate-500 to-slate-700", text: "text-slate-900", bubble: "bg-slate-50 border-slate-300" },
  jameel: { bg: "from-emerald-500 to-teal-600", text: "text-emerald-900", bubble: "bg-emerald-50 border-emerald-300" }
};

const characterNames = {
  saleem: "Saleem (Rickshaw Driver)",
  ahmed: "Ahmed Malik (BMW Driver)",
  raza: "Constable Raza",
  jameel: "Uncle Jameel (Tea Vendor)"
};

export default function Home() {
  const [currentTurn, setCurrentTurn] = useState(-1); // -1 for intro
  const [showDialogue, setShowDialogue] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const totalTurns = storyData.turns.length;

  useEffect(() => {
    if (currentTurn >= 0) {
      const timer = setTimeout(() => setShowDialogue(true), 500);
      return () => clearTimeout(timer);
    }
  }, [currentTurn]);

  useEffect(() => {
    let interval;
    if (isAutoPlaying && currentTurn < totalTurns - 1) {
      interval = setInterval(() => {
        setShowDialogue(false);
        setTimeout(() => {
          setCurrentTurn(prev => prev + 1);
        }, 300);
      }, 8000);
    } else if (currentTurn >= totalTurns - 1) {
      setIsAutoPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentTurn, totalTurns]);

  const goNext = () => {
    if (currentTurn < totalTurns) {
      setShowDialogue(false);
      setTimeout(() => setCurrentTurn(prev => prev + 1), 300);
    }
  };

  const goPrev = () => {
    if (currentTurn > -1) {
      setShowDialogue(false);
      setTimeout(() => setCurrentTurn(prev => prev - 1), 300);
    }
  };

  const restart = () => {
    setShowDialogue(false);
    setCurrentTurn(-1);
    setIsAutoPlaying(false);
  };

  const currentData = currentTurn >= 0 && currentTurn < totalTurns ? storyData.turns[currentTurn] : null;
  const isConclusion = currentTurn >= totalTurns;

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-100 via-orange-50 to-yellow-100">
      <div className="bg-linear-to-r from-amber-800 via-orange-700 to-red-800 text-white py-4 px-6 shadow-xl">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight">{storyData.title}</h1>
          <p className="text-amber-200 text-sm md:text-base mt-1">Shahrah-e-Faisal, Karachi</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white">
          <div className="relative h-125 md:h-150 overflow-hidden">
            <img 
              src={currentTurn % 2 === 0 ? sceneBackgrounds.main : sceneBackgrounds.alternate}
              alt="Scene"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            <AnimatePresence>
              {currentTurn === -1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center p-6"
                >
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl shadow-2xl border border-amber-200">
                    <h2 className="text-3xl font-bold text-amber-900 mb-4">Scene Setting</h2>
                    <p className="text-gray-700 text-lg leading-relaxed">{storyData.scenario}</p>
                    <div className="mt-6 flex gap-4 justify-center">
                      <Button 
                        onClick={goNext}
                        className="bg-linear-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-3 text-lg"
                      >
                        <Play className="w-5 h-5 mr-2" />
                        Begin Story
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {currentData && (
                <motion.div
                  key={currentTurn}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4 md:p-8"
                >
                  <motion.div 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="relative"
                  >
                    <img 
                      src={characterImages[currentData.character]}
                      alt={currentData.speaker}
                      className="h-48 md:h-72 object-contain drop-shadow-2xl"
                    />
                    <div className={`absolute -top-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-linear-to-r ${characterColors[currentData.character].bg} text-white text-sm font-semibold shadow-lg whitespace-nowrap`}>
                      {currentData.speaker}
                    </div>
                  </motion.div>

                  <AnimatePresence>
                    {showDialogue && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.4 }}
                        className="flex-1 ml-4 md:ml-8 mb-8"
                      >
                        <div className={`relative ${characterColors[currentData.character].bubble} border-2 rounded-2xl p-4 md:p-6 shadow-xl max-w-xl`}>
                          {/* Speech bubble tail */}
                          <div className={`absolute -left-3 bottom-8 w-6 h-6 ${characterColors[currentData.character].bubble} border-l-2 border-b-2 transform rotate-45`} />
                          
                          <p className={`text-sm md:text-base leading-relaxed ${characterColors[currentData.character].text}`}>
                            {currentData.dialogue.split('\n').map((line, i) => (
                              <span key={i}>
                                {line}
                                {i < currentData.dialogue.split('\n').length - 1 && <><br /><br /></>}
                              </span>
                            ))}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {isConclusion && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center p-6"
                >
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-3xl shadow-2xl border border-amber-200">
                    <h2 className="text-3xl font-bold text-amber-900 mb-4 text-center">The End</h2>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed italic">{storyData.conclusion}</p>
                    <div className="mt-6 flex justify-center">
                      <Button 
                        onClick={restart}
                        className="bg-linear-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-3"
                      >
                        <RotateCcw className="w-5 h-5 mr-2" />
                        Watch Again
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {currentData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-linear-to-r from-gray-900 to-gray-800 text-white p-4 md:p-6"
            >
              <div className="flex items-start gap-3">
                <div className="bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded uppercase tracking-wider shrink-0">
                  Director
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed italic">
                  {currentData.narration}
                </p>
              </div>
            </motion.div>
          )}

          <div className="bg-linear-to-r from-amber-900 to-orange-900 p-4 flex items-center justify-between">
            <Button
              onClick={goPrev}
              disabled={currentTurn <= -1}
              variant="ghost"
              className="text-white hover:bg-white/20 disabled:opacity-30"
            >
              <ChevronLeft className="w-6 h-6" />
              <span className="hidden md:inline ml-2">Previous</span>
            </Button>

            <div className="flex items-center gap-4">
              <div className="text-white/80 text-sm">
                {currentTurn === -1 ? 'Intro' : isConclusion ? 'Conclusion' : `Turn ${currentTurn + 1} of ${totalTurns}`}
              </div>
              
              {!isConclusion && currentTurn >= 0 && (
                <Button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  variant="ghost"
                  className={`text-white hover:bg-white/20 ${isAutoPlaying ? 'bg-white/20' : ''}`}
                >
                  {isAutoPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <Play className="w-5 h-5" />}
                </Button>
              )}

              <Button
                onClick={restart}
                variant="ghost"
                className="text-white hover:bg-white/20"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </div>

            <Button
              onClick={goNext}
              disabled={isConclusion}
              variant="ghost"
              className="text-white hover:bg-white/20 disabled:opacity-30"
            >
              <span className="hidden md:inline mr-2">Next</span>
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>

        <div className="mt-4 bg-white/50 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-linear-to-r from-amber-500 to-orange-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentTurn + 2) / (totalTurns + 2)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(characterNames).map(([key, name]) => (
            <div 
              key={key}
              className={`flex items-center gap-3 bg-white rounded-xl p-3 shadow-md border border-gray-200 ${currentData?.character === key ? 'ring-2 ring-amber-500' : ''}`}
            >
              <div className="w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                <img 
                  src={characterImages[key]} 
                  alt={name}
                  className="w-full h-full object-contain object-center"
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-gray-700">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
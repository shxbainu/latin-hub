// Translation practice: subjunctive sentences from the exercises in Jenney's Lessons 44-49.
// dir 'la' = read the Latin (book's "Read the Latin and translate"); dir 'en' = make the Latin (book's English exercises; our Latin).
// key = the subjunctive verb(s) the Latin must contain (any one of the list counts); tip = why that form.
export const TR_TYPES = [['all', 'All'], ['purpose', 'Purpose'], ['command', 'Indirect command'], ['fear', 'Fearing'], ['question', 'Indirect question'], ['result', 'Result'], ['cum', 'Cum']];
export const TR_DIRS = [['both', 'Both ways'], ['la', 'Latin → English'], ['en', 'English → Latin']];
export const TR_TYPE_NAME = Object.fromEntries(TR_TYPES);

const L = (lesson, type, la, en, key, tip) => ({ dir: 'la', lesson, type, la, en, key, tip });
const E = (lesson, type, en, la, key, tip) => ({ dir: 'en', lesson, type, la, en, key, tip });

export const SENTENCES = [
  // Lesson 44: purpose
  L(44, 'purpose', 'Pugnemus fortiter ut a duce laudemur.', 'Let us fight bravely so that we may be praised by the leader.', ['laudemur'], 'ut + present subjunctive: purpose after a "now" verb (pugnemus).'),
  L(44, 'purpose', 'Mercatores ad nostram urbem venerunt ut pecuniam facerent.', 'The merchants came to our city to make money.', ['facerent'], 'venerunt is past, so the purpose verb is imperfect.'),
  L(44, 'purpose', 'Celerrime cucurrit ne a suo patre caperetur.', 'He ran very quickly so as not to be caught by his father.', ['caperetur'], 'ne = so as not to. Past main verb → imperfect passive.'),
  L(44, 'purpose', 'Nuntius ad urbem missus est qui cives de periculis moneret.', 'A messenger was sent to the city to warn the citizens about the dangers.', ['moneret'], 'qui + subjunctive = relative purpose: "who was to warn" = "to warn".'),
  L(44, 'purpose', 'Multas orationes scripsit quas alii dicerent.', 'He wrote many speeches for others to deliver.', ['dicerent'], 'quas + subjunctive = relative purpose, pointing back to orationes.'),
  L(44, 'purpose', 'Barbari fossam lapidibus complere inceperunt ut copias traducerent et castra occuparent.', 'The barbarians began to fill the ditch with stones in order to lead their forces across and seize the camp.', ['traducerent', 'occuparent'], 'Two purpose verbs, both imperfect after the past verb inceperunt.'),
  E(44, 'purpose', 'I sent a messenger to report this.', 'Nuntium misi ut hoc nuntiaret.', ['nuntiaret'], 'Purpose, past main verb → imperfect. Also right: qui hoc nuntiaret.'),
  E(44, 'purpose', 'I shall send men to defend the bridge.', 'Viros mittam qui pontem defendant.', ['defendant'], 'Future main verb → present subjunctive. ut pontem defendant is also right.'),
  E(44, 'purpose', 'He had fled so as not to be killed.', 'Fugerat ne interficeretur.', ['interficeretur'], 'Pluperfect main verb is past → imperfect. "Not to" for purpose = ne.'),
  E(44, 'purpose', 'They are fleeing so as not to be killed.', 'Fugiunt ne interficiantur.', ['interficiantur'], 'Present main verb → present subjunctive, passive.'),

  // Lesson 45: indirect commands
  L(45, 'command', 'Tribunis imperat ut itinere Helvetios prohibeant.', 'He orders the tribunes to keep the Helvetians from their route.', ['prohibeant'], 'impero + dative + ut. Present main verb → present.'),
  L(45, 'command', 'Caesar ab eis postulavit ut decem ex principibus ad se adducerentur.', 'Caesar demanded of them that ten of the chiefs be brought to him.', ['adducerentur'], 'postulo + a/ab. se refers to Caesar, who gives the order.'),
  L(45, 'command', 'Te rogabo ut has litteras ad consulem portes.', 'I shall ask you to carry this letter to the consul.', ['portes'], 'rogo + accusative (te). Future main verb → present.'),
  L(45, 'command', 'Cives milites rogaverunt ne castra prope urbem ponerent.', 'The citizens asked the soldiers not to pitch camp near the city.', ['ponerent'], 'ne = not to. Past main verb → imperfect.'),
  L(46, 'command', 'Ab hostibus victis postulabunt ut omnia arma sibi tradant.', 'They will demand of the conquered enemy that they hand over all their weapons to them.', ['tradant'], 'postulo + ab. sibi = the ones demanding.'),
  E(45, 'command', 'We shall persuade them to remain.', 'Eis persuadebimus ut maneant.', ['maneant'], 'persuadeo takes the dative (eis). Future → present subjunctive.'),
  E(45, 'command', 'I advise you not to walk.', 'Te moneo ne ambules.', ['ambules', 'ambuletis'], 'moneo takes the accusative. Not to = ne.'),
  E(45, 'command', 'We warn you to flee.', 'Te monemus ut fugias.', ['fugias', 'fugiatis'], 'moneo + accusative + ut. Present main verb → present.'),
  E(45, 'command', 'He commanded them to halt.', 'Eis imperavit ut consisterent.', ['consisterent'], 'impero + dative. Past → imperfect. (With mando: eis mandavit ut consisterent.)'),

  // Lesson 46: fearing
  L(46, 'fear', 'Bellum non gerent quod timent ne frumenta sua et villae aedificiaque omnia capiantur.', 'They will not wage war because they fear that their grain and their farmhouses and all their buildings will be captured.', ['capiantur'], 'After fear, ne = that. Present timent → present.'),
  L(46, 'fear', 'Tertia vigilia ignes in hostium castris visi sunt; imperator noster ergo timuit ne illi fugere incepissent.', 'In the third watch fires were seen in the enemy\'s camp; our general therefore feared that they had begun to flee.', ['incepissent'], 'Past main verb, and the beginning was already over → pluperfect.'),
  E(46, 'fear', 'He feared that I would run.', 'Timuit ne currerem.', ['currerem'], 'Fear + "that" = ne. Past, same time or later → imperfect.'),
  E(46, 'fear', 'We fear that they are not fleeing.', 'Timemus ut fugiant.', ['fugiant'], 'Fear + "that… not" = ut (or ne non fugiant). Present → present.'),
  E(46, 'fear', 'She feared that he had been killed.', 'Timuit ne interfectus esset.', ['interfectus esset'], 'Already over before she feared → pluperfect passive: participle + esset.'),
  E(46, 'fear', 'They fear that he is sleeping.', 'Timent ne dormiat.', ['dormiat'], 'Present main verb, same time → present.'),

  // Lesson 47: indirect questions
  L(47, 'question', 'Te rogabit ubi fueris.', 'He will ask you where you have been.', ['fueris'], 'Future main verb, already over → perfect subjunctive.'),
  L(47, 'question', 'Rogavi utrum agricolis an mercatoribus pecunia daretur.', 'I asked whether the money was being given to the farmers or to the merchants.', ['daretur'], 'utrum… an = whether… or. Past, same time → imperfect.'),
  L(47, 'question', 'Nautae nostri sciverunt quot naves in portum pervenissent.', 'Our sailors knew how many ships had arrived in the harbor.', ['pervenissent'], 'Past main verb, already over → pluperfect.'),
  L(47, 'question', 'Rogavi meum patrem quo in loco vestem posuisset.', 'I asked my father in what place he had put the clothing.', ['posuisset'], 'Past, already over → pluperfect.'),
  L(47, 'question', 'Dei immortales sciunt quid homines fecerint et faciant et facturi sint.', 'The immortal gods know what men have done and are doing and are going to do.', ['fecerint', 'faciant', 'facturi sint'], 'All three times after a present verb: perfect (done), present (doing), -urus sim (will do).'),
  L(47, 'question', 'Consul timens ne urbs caperetur rogabat quantae essent hostium copiae.', 'The consul, fearing that the city would be captured, kept asking how large the enemy\'s forces were.', ['caperetur', 'essent'], 'A fear clause (ne caperetur) and an indirect question (quantae essent), both imperfect after rogabat.'),
  L(47, 'question', 'Nuntii missi sunt qui a rege quaererent cur in Graeciam exercitum traduxisset.', 'Messengers were sent to ask the king why he had led his army across into Greece.', ['quaererent', 'traduxisset'], 'qui quaererent = relative purpose; cur traduxisset = indirect question, already over → pluperfect.'),
  E(47, 'question', 'He asked who had been fighting.', 'Rogavit quis pugnavisset.', ['pugnavisset'], 'Past, already over → pluperfect.'),
  E(47, 'question', 'Do you know to whom she gave it?', 'Scisne cui id dederit?', ['dederit'], 'Present main verb, already over → perfect subjunctive.'),
  E(47, 'question', 'I knew what she was saying.', 'Scivi quid diceret.', ['diceret'], 'Past, same time → imperfect.'),
  E(47, 'question', 'I do not know where he will find it.', 'Nescio ubi id inventurus sit.', ['inventurus sit'], 'A future action in an indirect question: -urus sim (now) / -urus essem (past).'),

  // Lesson 48: result
  L(48, 'result', 'Tela tanta vi coniecerunt ut duodeviginti ex hostibus interficerentur.', 'They hurled their weapons with such great force that eighteen of the enemy were killed.', ['interficerentur'], 'tanta sets up the result. Past → imperfect.'),
  L(48, 'result', 'Virtus peditum nostrorum tanta erat ut vinci non possent.', 'The courage of our infantry was so great that they could not be conquered.', ['possent'], 'Negative result = ut… non, never ne.'),
  L(48, 'result', 'Accidit ut nemo mitteretur qui nobis auxilio esset.', 'It happened that no one was sent to help us.', ['mitteretur', 'esset'], 'accidit ut = it happened that. qui auxilio esset = relative purpose ("to be a help").'),
  L(48, 'result', 'Meus frater tam validus est ut tuum gladium frangere possit.', 'My brother is so strong that he can break your sword.', ['possit'], 'tam sets up the result. Present → present.'),
  L(48, 'result', 'Erant in hostium castris tot milites ut satis cibi et aquae non esset.', 'There were so many soldiers in the enemy\'s camp that there was not enough food and water.', ['esset'], 'tot = so many. Negative result: ut… non.'),
  L(48, 'result', 'Consul efficiet ut ille senator malus ab urbe discedat.', 'The consul will bring it about that that wicked senator leaves the city.', ['discedat'], 'efficio ut = bring it about that. Future → present.'),
  E(48, 'result', 'Marcus was so strong that he was able to defeat the rest of the boys.', 'Marcus tam validus erat ut ceteros pueros superare posset.', ['posset'], 'so + adjective = tam. Past → imperfect.'),
  E(48, 'result', 'That river is so wide that we cannot see the enemy\'s camp.', 'Illud flumen tam latum est ut castra hostium videre non possimus.', ['possimus'], 'Negative result: ut… non. Present → present.'),
  E(48, 'result', 'It is necessary that we find enough food.', 'Necesse est ut satis cibi inveniamus.', ['inveniamus'], 'necesse est ut + subjunctive. Present → present.'),

  // Lesson 49: cum
  L(49, 'cum', 'Cum animal vulneratum invenire non possemus, coacti sumus id relinquere in silva.', 'Since we could not find the wounded animal, we were forced to leave it in the forest.', ['possemus'], 'cum + subjunctive giving a reason → since.'),
  L(49, 'cum', 'Cum ad illam insulam pulcherrimam pervenissent, ibi manere constituerunt.', 'When they had arrived at that very beautiful island, they decided to stay there.', ['pervenissent'], 'Past circumstances → when. Pluperfect = had arrived.'),
  L(49, 'cum', 'Cum multum frumentum non habeamus, eis tamen magnam partem dabimus.', 'Although we do not have much grain, we shall nevertheless give them a large part.', ['habeamus'], 'tamen in the main clause → although.'),
  L(49, 'cum', 'Cum sagittas suas amisisset, Gallorum ducem petere non potuit.', 'Since he had lost his arrows, he could not attack the leader of the Gauls.', ['amisisset'], 'A reason → since. Already over → pluperfect.'),
  L(49, 'cum', 'Cum Caesar esset in Gallia, multa consilia ei proposita sunt a legatis.', 'When Caesar was in Gaul, many plans were proposed to him by the envoys.', ['esset'], 'Past circumstances → when. Same time → imperfect.'),
  E(49, 'cum', 'Although they have received many serious wounds, nevertheless they are fighting very bravely.', 'Cum multa gravia vulnera acceperint, tamen fortissime pugnant.', ['acceperint'], 'Although → cum + subjunctive, with tamen. Present main verb, already over → perfect.'),
  E(49, 'cum', 'When all the infantry had assembled, Caesar gave the signal for battle.', 'Cum omnes pedites convenissent, Caesar signum proelii dedit.', ['convenissent'], 'Past circumstances → cum + pluperfect subjunctive.'),
  E(49, 'cum', 'Since the enemy saw that they could not take our city, they were laying waste our fields.', 'Cum hostes viderent se urbem nostram capere non posse, agros nostros vastabant.', ['viderent'], 'Since → cum + subjunctive. Past, same time → imperfect.'),
].map((s, i) => ({ ...s, id: 'tr' + i }));

// The key verb is in the typed Latin (no macrons, j = i, any case/punctuation)?
const norm = (s) => ' ' + String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/j/g, 'i').replace(/[^a-z]+/g, ' ').trim() + ' ';
export const hasKey = (s, typed) => s.key.some((k) => norm(typed).includes(norm(k)));

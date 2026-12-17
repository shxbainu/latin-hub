// Words the student got wrong on graded papers (from the photos), used to put them first in vocab drills.
export const MISSED_WORDS = [
  'teneo', 'terreo', 'passus', 'pax', 'mox', 'vulnus', 'audacia', 'alienus', 'instruo', 'satis', 'num', 'tam', 'talis', 'quantus',
  'tantus', 'accido', 'regio', 'tribunus', 'cupiditas', 'deficio', 'dimitto', 'incito', 'intermitto', 'negotium', 'tot', 'sic', 'flumen',
  'coorior', 'venio', 'pervenio', 'imperator', 'copia',
  'olim', 'puer', 'tandem', 'ab', 'imperium', 'oppidum', 'dux', 'hora', 'pedes',
  'vallum', 'calamitas', 'conservo', 'impeditus', 'subito', 'procul', 'quot', 'umquam', 'praeterea', 'regio', 'vis', 'consisto',
];
// Words that are obvious (English look-alikes, names, first-year basics). Everything else in lessons 1–49 counts as a hard word.
export const EASY_WORDS = `aqua femina fortuna Gallia insula Italia lingua littera memoria natura poeta provincia puella vita est sunt amicitia patria
amo do laudo navigo porto pugno specto voco Europa Germania Hispania nauta porta Roma terra tuba via villa quid -ne amicus annus dea deus
equus filia filius gladius puer servus vir bellum caelum donum verbum bonus longus magnus malus meus multus parvus tuus habito laboro narro
nuntio liber noster vester ambulo clamo demonstro libero Africa Asia animus arma captivus numerus signum dominus ira magister causa
epistula fabula hora Iulia Iulius Lucius Marcus pecunia regina albus novus verus consul frater mater pater rex soror Caesar corpus nomen
tempus Germanus Graecus Hispanus Romanus animal civis mare mons mors navis pons urbs Helvetius habeo moveo video facilis fortis potens
similis Troianus pax lux vox respondeo Britannia Britannus Gallus Graecia Helvetia mensa victoria defendo mitto antiquus capio facio dico
scribo curro libertas nox timor homo lex pars vinum murus domus exercitus manus senatus audio dormio venio dies res publicus possum absum
adsum difficilis dissimilis nobilis toga victor unus ipse idem credo scio luna sol stella senator aurum centurio forum oculus immortalis
privatus necesse communis`.split(/\s+/);
// Words from the student's own diagnostic sheet (Dec 16): always count as "don't know" in the sort.
export const SHEET_WORDS = `talis ibi multitudo eo iniquus committo paene tamen excedo traduco probo valeo trado adventus paulum postulo
propinquus propter interim -ne copia munio cedo proelium moneo valles locus tandem reddo iniuria pervenio inimicus unde contineo delecto
collis quod iacio vel etiam tam officium discedo`.split(/\s+/);

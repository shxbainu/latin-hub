// Fill in a whole chart from memory, one chart per pronoun. A cell is "form" or "form/other accepted form"; "-" = no form.
const CASES = ['Nom.', 'Gen.', 'Dat.', 'Acc.', 'Abl.'];
const cell = (x) => (x === '-' ? null : x.split('/'));
// Personal pronouns: singular and plural columns.
const two = (title, cols, sg, pl) => ({ title, cols, rows: CASES.map((c, i) => [c, cell(sg.split(' ')[i]), ...(pl ? [cell(pl.split(' ')[i])] : [])]) });
// Three genders, singular then plural: each row is "m f n" for that case.
const g3 = (title, sg, pl) => ({ title, cols: ['m. sing.', 'f. sing.', 'n. sing.', 'm. plural', 'f. plural', 'n. plural'],
  rows: CASES.map((c, i) => [c, ...sg[i].split(' ').map(cell), ...pl[i].split(' ').map(cell)]) });
export const PRON_CHARTS = [
  two('ego / nos (I, we)', ['I (sing.)', 'we (plural)'], 'ego mei mihi me me', 'nos nostrum/nostri nobis nos nobis'),
  two('tu / vos (you)', ['you (sing.)', 'you all (plural)'], 'tu tui tibi te te', 'vos vestrum/vestri vobis vos vobis'),
  two('sui (himself, themselves)', ['sing. and plural (same)'], '- sui sibi se/sese se/sese'),
  g3('is, ea, id (he, she, it)', ['is ea id', 'eius eius eius', 'ei ei ei', 'eum eam id', 'eo ea eo'], ['ei/ii eae ea', 'eorum earum eorum', 'eis/iis eis/iis eis/iis', 'eos eas ea', 'eis/iis eis/iis eis/iis']),
  g3('hic, haec, hoc (this)', ['hic haec hoc', 'huius huius huius', 'huic huic huic', 'hunc hanc hoc', 'hoc hac hoc'], ['hi hae haec', 'horum harum horum', 'his his his', 'hos has haec', 'his his his']),
  g3('ille, illa, illud (that)', ['ille illa illud', 'illius illius illius', 'illi illi illi', 'illum illam illud', 'illo illa illo'], ['illi illae illa', 'illorum illarum illorum', 'illis illis illis', 'illos illas illa', 'illis illis illis']),
  g3('ipse, ipsa, ipsum (-self)', ['ipse ipsa ipsum', 'ipsius ipsius ipsius', 'ipsi ipsi ipsi', 'ipsum ipsam ipsum', 'ipso ipsa ipso'], ['ipsi ipsae ipsa', 'ipsorum ipsarum ipsorum', 'ipsis ipsis ipsis', 'ipsos ipsas ipsa', 'ipsis ipsis ipsis']),
  g3('idem, eadem, idem (the same)', ['idem eadem idem', 'eiusdem eiusdem eiusdem', 'eidem eidem eidem', 'eundem eandem idem', 'eodem eadem eodem'], ['eidem/iidem/idem eaedem eadem', 'eorundem earundem eorundem', 'eisdem/iisdem/isdem eisdem/iisdem/isdem eisdem/iisdem/isdem', 'eosdem easdem eadem', 'eisdem/iisdem/isdem eisdem/iisdem/isdem eisdem/iisdem/isdem']),
  g3('qui, quae, quod (who, which)', ['qui quae quod', 'cuius cuius cuius', 'cui cui cui', 'quem quam quod', 'quo qua quo'], ['qui quae quae', 'quorum quarum quorum', 'quibus quibus quibus', 'quos quas quae', 'quibus quibus quibus']),
];


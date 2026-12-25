// Law sheet of each chapter: [group, [[English law, Arabic law, note], ...]]
window.SHEET = {
1:[['الكلفة المستهدفة', [
  ['Target cost = Target price − Desired operating income per unit', 'الكلفة المستهدفة = السعر المستهدف − الربح المرغوب للوحدة'],
  ['Desired operating income per unit = Target price × Desired profit %', 'الربح المرغوب للوحدة = السعر المستهدف × نسبة الربح', 'إذا أعطاك السؤال نسبة ربح من السعر.'],
  ['Total target cost = Target cost × Units', 'إجمالي الكلفة المستهدفة = الكلفة المستهدفة × الوحدات']]]],
2:[['كلفة الوحدة الواحدة', [
  ['Direct materials per unit = Quantity × Price', 'مواد الوحدة = الكمية × السعر', 'إذا كانت أكثر من مادة، احسب كل مادة ثم اجمع.'],
  ['Direct labor per unit = Hours × Rate', 'أجور الوحدة = الساعات × المعدل'],
  ['Variable overhead per unit = Hours × Variable overhead rate', 'المتغيرة للوحدة = الساعات × معدل المتغيرة'],
  ['Fixed overhead per unit = Hours × Fixed overhead rate', 'الثابتة للوحدة = الساعات × معدل الثابتة'],
  ['Manufacturing overhead per unit = Hours × Total overhead rate', 'غير المباشرة للوحدة = الساعات × المعدل الإجمالي', 'طريق مختصر بدل القانونين السابقين.'],
  ['Standard cost per unit = Direct materials + Direct labor + Manufacturing overhead', 'الكلفة المعيارية للوحدة = المواد + الأجور + غير المباشرة']]],
 ['الكلفة الإجمالية', [
  ['Direct materials costs = Quantity × Price × Units', 'كلفة المواد = الكمية × السعر × الوحدات', 'per unit: لا نضرب بالوحدات. costs: نضرب بالوحدات.'],
  ['Direct labor costs = Hours × Rate × Units', 'كلفة الأجور = الساعات × المعدل × الوحدات'],
  ['Manufacturing overhead = Hours × Total overhead rate × Units', 'غير المباشرة = الساعات × المعدل الإجمالي × الوحدات'],
  ['Total standard cost = Cost per unit × Units', 'إجمالي الكلفة المعيارية = كلفة الوحدة × الوحدات'],
  ['Standard quantity (SQ) = Quantity per unit × Actual units', 'الكمية المعيارية = كمية الوحدة × الوحدات الفعلية', 'خذ الوحدات الفعلية دائماً، لا المخططة.'],
  ['Standard hours (SH) = Hours per unit × Actual units', 'الساعات المعيارية = ساعات الوحدة × الوحدات الفعلية']]],
 ['معدلات التكاليف غير المباشرة', [
  ['Variable overhead rate = Budgeted variable overhead ÷ Normal capacity', 'معدل المتغيرة = المتغيرة المخططة ÷ الطاقة الطبيعية'],
  ['Fixed overhead rate = Budgeted fixed overhead ÷ Normal capacity', 'معدل الثابتة = الثابتة المخططة ÷ الطاقة الطبيعية'],
  ['Total overhead rate = Total budgeted overhead ÷ Normal capacity', 'المعدل الإجمالي = إجمالي المخططة ÷ الطاقة الطبيعية'],
  ['Total overhead rate = Variable overhead rate + Fixed overhead rate', 'المعدل الإجمالي = معدل المتغيرة + معدل الثابتة', 'إذا عرفت اثنين فالثالث بالجمع أو الطرح.'],
  ['Allocated overhead = Standard hours × Total overhead rate', 'غير المباشرة المحمّلة = الساعات المعيارية × المعدل الإجمالي']]],
 ['كيف نضع المعيار', [
  ['Standard quantity per unit = Net quantity + Normal waste', 'الكمية المعيارية للوحدة = الكمية الصافية + الهدر الطبيعي'],
  ['Standard price = Purchase price + Purchase costs − Discount', 'السعر المعياري = سعر الشراء + كلف الشراء − الخصم'],
  ['Standard hours per unit = Net hours + Normal idle time', 'الساعات المعيارية للوحدة = الساعات الصافية + الضائع الطبيعي'],
  ['Standard rate = Basic rate + Fringe benefits', 'المعدل المعياري = الأجر الأساسي + المزايا الإضافية']]]],
3:[['انحرافات المواد', [
  ['Total direct materials variance = (Standard quantity × Standard price) − (Actual quantity × Actual price)', 'الانحراف الكلي للمواد = (الكمية المعيارية × السعر المعياري) − (الكمية الفعلية × السعر الفعلي)', 'المعياري أكبر: F. الفعلي أكبر: U.'],
  ['Materials price variance = (Standard price − Actual price) × Actual quantity', 'انحراف السعر = (السعر المعياري − السعر الفعلي) × الكمية الفعلية', 'السعر الفعلي أقل: F. أكبر: U.'],
  ['Materials quantity variance = (Standard quantity − Actual quantity) × Standard price', 'انحراف الكمية = (الكمية المعيارية − الكمية الفعلية) × السعر المعياري', 'الكمية الفعلية أقل: F. أكبر: U.'],
  ['Purchase price variance = (Standard price − Actual price) × Quantity purchased', 'انحراف سعر الشراء = (السعر المعياري − السعر الفعلي) × الكمية المشتراة', 'إذا طلب انحراف السعر عند الشراء.'],
  ['Total direct materials variance = Price variance + Quantity variance', 'الانحراف الكلي للمواد = انحراف السعر + انحراف الكمية', 'للتأكد. إذا كان أحدهما F والآخر U فاطرح وخذ إشارة الأكبر.'],
  ['Actual price (AP) = Total actual cost ÷ Actual quantity', 'السعر الفعلي = إجمالي الكلفة الفعلية ÷ الكمية الفعلية', 'إذا أعطاك كلفة الشراء، فاقسم على الكمية المشتراة.']]],
 ['المزج والعائد', [
  ['Standard mix % = Standard quantity of material ÷ Total standard quantity', 'النسبة المعيارية = الكمية المعيارية للمادة ÷ إجمالي الكمية المعيارية'],
  ['Actual mix % = Actual quantity of material ÷ Total actual quantity', 'النسبة الفعلية = الكمية الفعلية للمادة ÷ إجمالي الكمية الفعلية', 'اتركها كسراً إذا لم تكن القسمة نهائية.'],
  ['Materials mix variance = Total actual quantity × (Standard mix % − Actual mix %) × Standard price', 'انحراف المزج = إجمالي الكمية الفعلية × (النسبة المعيارية − النسبة الفعلية) × السعر المعياري', 'لكل مادة وحدها، ثم اجمع. النسبة الفعلية أقل: F.'],
  ['Materials yield variance = (Total standard quantity − Total actual quantity) × Standard mix % × Standard price', 'انحراف العائد = (إجمالي الكمية المعيارية − إجمالي الكمية الفعلية) × النسبة المعيارية × السعر المعياري', 'إجمالي الفعلية أقل: F. أكبر: U.'],
  ['Quantity variance = Mix variance + Yield variance', 'انحراف الكمية = انحراف المزج + انحراف العائد', 'للتأكد.'],
  ['Labor mix variance = Total actual hours × (Standard mix % − Actual mix %) × Standard rate', 'انحراف مزج العمل = إجمالي الساعات الفعلية × (النسبة المعيارية − النسبة الفعلية) × المعدل المعياري', 'مثل المواد، لكن للعمال: ماهر وغير ماهر.'],
  ['Labor yield variance = (Total standard hours − Total actual hours) × Standard mix % × Standard rate', 'انحراف عائد العمل = (إجمالي الساعات المعيارية − إجمالي الساعات الفعلية) × النسبة المعيارية × المعدل المعياري', 'مجموع المزج والعائد هنا يساوي انحراف الوقت.']]],
 ['انحرافات الأجور', [
  ['Total labor variance = (Standard hours × Standard rate) − (Actual hours × Actual rate)', 'الانحراف الكلي للأجور = (الساعات المعيارية × المعدل المعياري) − (الساعات الفعلية × المعدل الفعلي)', 'المعياري أكبر: F. الفعلي أكبر: U.'],
  ['Labor rate variance = (Standard rate − Actual rate) × Actual hours', 'انحراف المعدل = (المعدل المعياري − المعدل الفعلي) × الساعات الفعلية', 'المعدل الفعلي أقل: F. أكبر: U.'],
  ['Labor time variance = (Standard hours − Actual hours) × Standard rate', 'انحراف الوقت = (الساعات المعيارية − الساعات الفعلية) × المعدل المعياري', 'الساعات الفعلية أقل: F. أكبر: U.'],
  ['Total labor variance = Rate variance + Time variance', 'الانحراف الكلي للأجور = انحراف المعدل + انحراف الوقت', 'للتأكد.'],
  ['Actual rate (AR) = Total actual wages ÷ Actual hours', 'المعدل الفعلي = إجمالي الأجور الفعلية ÷ الساعات الفعلية']]],
 ['الوقت الضائع والإضافي', [
  ['Actual hours (AH) = Normal hours + Overtime hours + Normal idle time', 'الساعات الفعلية = الساعات العادية + الساعات الإضافية + الضائع الطبيعي', 'أضف الطبيعي إذا لم يكن مسجلاً. وغير الطبيعي لا يدخل: إذا كان ضمن الساعات فاطرحه.'],
  ['Cost of normal idle time = Normal idle time × Actual rate', 'كلفة الضائع الطبيعي = الضائع الطبيعي × المعدل الفعلي'],
  ['Cost of abnormal idle time = Abnormal idle time × Actual rate', 'كلفة الضائع غير الطبيعي = الضائع غير الطبيعي × المعدل الفعلي'],
  ['Idle time variance = Abnormal idle time × Standard rate', 'انحراف الوقت الضائع = الضائع غير الطبيعي × المعدل المعياري', 'غير ملائم U دائماً. انتبه: المعياري هنا، والفعلي في الكلفة.'],
  ['Overtime premium = Overtime hours × Premium per hour', 'علاوة الإضافي = الساعات الإضافية × زيادة الساعة']]]],
4:[['الموازنة المرنة', [
  ['Flexible budget = Budgeted fixed overhead + (Standard variable rate × Hours)', 'الموازنة المرنة = الثابتة المخططة + (معدل المتغيرة × الساعات)', 'الثابتة لا تتغير بين المستويات.'],
  ['Variable overhead rate = Difference in total overhead ÷ Difference in hours', 'معدل المتغيرة = فرق إجمالي المبلغ ÷ فرق الساعات', 'إذا أعطاك الإجمالي فقط عند مستويين.'],
  ['Fixed overhead = Total overhead − (Standard variable rate × Hours)', 'الثابتة = الإجمالي − (معدل المتغيرة × الساعات)', 'المبلغ والساعات من المستوى نفسه.']]],
 ['نحضّر قبل الانحرافات', [
  ['Variable overhead rate = Budgeted variable overhead ÷ Normal capacity', 'معدل المتغيرة = المتغيرة المخططة ÷ الطاقة الطبيعية'],
  ['Fixed overhead rate = Budgeted fixed overhead ÷ Normal capacity', 'معدل الثابتة = الثابتة المخططة ÷ الطاقة الطبيعية'],
  ['Total overhead rate = Variable overhead rate + Fixed overhead rate', 'المعدل الإجمالي = معدل المتغيرة + معدل الثابتة'],
  ['Normal capacity = Total budgeted overhead ÷ Total overhead rate', 'الطاقة الطبيعية = إجمالي المخططة ÷ المعدل الإجمالي', 'إذا كانت الطاقة مجهولة.'],
  ['Standard hours (SH) = Hours per unit × Actual units', 'الساعات المعيارية = ساعات الوحدة × الوحدات الفعلية'],
  ['Actual overhead = Actual variable overhead + Actual fixed overhead', 'التكاليف الفعلية = المتغيرة الفعلية + الثابتة الفعلية'],
  ['Flexible budget for standard hours = Budgeted fixed overhead + (Standard variable rate × Standard hours)', 'الموازنة للساعات المعيارية = الثابتة المخططة + (معدل المتغيرة × الساعات المعيارية)'],
  ['Flexible budget for actual hours = Budgeted fixed overhead + (Standard variable rate × Actual hours)', 'الموازنة للساعات الفعلية = الثابتة المخططة + (معدل المتغيرة × الساعات الفعلية)']]],
 ['المجموعة الأولى: قانون واحد', [
  ['Total overhead variance = (Standard hours × Total overhead rate) − Actual overhead', 'الانحراف الكلي = (الساعات المعيارية × المعدل الإجمالي) − التكاليف الفعلية', 'التكاليف الفعلية أقل: F. أكبر: U.']]],
 ['المجموعة الثانية: قانونان', [
  ['Controllable variance = Flexible budget for standard hours − Actual overhead', 'انحراف المراقبة = الموازنة للساعات المعيارية − التكاليف الفعلية', 'التكاليف الفعلية أقل: F. أكبر: U.'],
  ['Volume variance = Flexible budget for standard hours − (Standard hours × Total overhead rate)', 'انحراف الحجم = الموازنة للساعات المعيارية − (الساعات المعيارية × المعدل الإجمالي)', 'الترتيب معكوس: الساعات المعيارية أقل من الطاقة: U. أكبر: F.'],
  ['Total overhead variance = Controllable variance + Volume variance', 'الانحراف الكلي = انحراف المراقبة + انحراف الحجم', 'للتأكد.']]],
 ['المجموعة الثالثة: ثلاثة قوانين', [
  ['Spending variance = Flexible budget for actual hours − Actual overhead', 'انحراف الإنفاق = الموازنة للساعات الفعلية − التكاليف الفعلية', 'التكاليف الفعلية أقل: F. أكبر: U.'],
  ['Efficiency variance = Flexible budget for actual hours − Flexible budget for standard hours', 'انحراف الكفاءة = الموازنة للساعات الفعلية − الموازنة للساعات المعيارية', 'الترتيب معكوس: الساعات الفعلية أكبر من المعيارية: U. أقل: F.'],
  ['Total overhead variance = Spending + Efficiency + Volume', 'الانحراف الكلي = الإنفاق + الكفاءة + الحجم', 'الحجم هو نفسه من المجموعة الثانية.']]],
 ['المجموعة الرابعة: المتغيرة وحدها', [
  ['Total variable overhead variance = (Standard hours × Standard variable rate) − Actual variable overhead', 'الانحراف الكلي للمتغيرة = (الساعات المعيارية × معدل المتغيرة) − المتغيرة الفعلية', 'التكاليف الفعلية أقل: F. أكبر: U.'],
  ['Variable spending variance = Actual variable overhead − (Actual hours × Standard variable rate)', 'إنفاق المتغيرة = المتغيرة الفعلية − (الساعات الفعلية × معدل المتغيرة)', 'الترتيب معكوس، فالفعلي أولاً: التكاليف الفعلية أكبر: U. أقل: F.'],
  ['Variable efficiency variance = (Standard hours − Actual hours) × Standard variable rate', 'كفاءة المتغيرة = (الساعات المعيارية − الساعات الفعلية) × معدل المتغيرة', 'الساعات الفعلية أقل: F. أكبر: U.']]],
 ['المجموعة الرابعة: الثابتة وحدها', [
  ['Total fixed overhead variance = (Standard hours × Standard fixed rate) − Actual fixed overhead', 'الانحراف الكلي للثابتة = (الساعات المعيارية × معدل الثابتة) − الثابتة الفعلية', 'التكاليف الفعلية أقل: F. أكبر: U.'],
  ['Fixed spending variance = Budgeted fixed overhead − Actual fixed overhead', 'إنفاق الثابتة = الثابتة المخططة − الثابتة الفعلية', 'لا توجد ساعات في هذا القانون. التكاليف الفعلية أقل: F.'],
  ['Fixed volume variance = (Normal capacity hours − Standard hours) × Standard fixed rate', 'حجم الثابتة = (ساعات الطاقة − الساعات المعيارية) × معدل الثابتة', 'الترتيب معكوس: الساعات المعيارية أقل من الطاقة: U. أكبر: F.'],
  ['Total overhead variance = Variable spending + Variable efficiency + Fixed spending + Fixed volume', 'الانحراف الكلي = إنفاق المتغيرة + كفاءة المتغيرة + إنفاق الثابتة + حجم الثابتة', 'للتأكد.']]]],
5:[['المبالغ التي تدخل القيود', [
  ['Materials purchased at standard = Quantity purchased × Standard price', 'المواد المشتراة بالمعياري = الكمية المشتراة × السعر المعياري', 'مدين المواد، إذا حسبنا انحراف السعر عند الشراء.'],
  ['Materials used at standard = Actual quantity × Standard price', 'المواد المستخدمة بالمعياري = الكمية الفعلية × السعر المعياري', 'دائن المواد عند الصرف، إذا حسبنا انحراف السعر عند الشراء.'],
  ['Materials in WIP = Standard quantity × Standard price', 'المواد في التشغيل = الكمية المعيارية × السعر المعياري', 'مدين الإنتاج تحت التشغيل. وفي كل القيود: الانحراف U مدين، والانحراف F دائن.'],
  ['Labor in WIP = Standard hours × Standard rate', 'الأجور في التشغيل = الساعات المعيارية × المعدل المعياري', 'مدين الإنتاج تحت التشغيل.'],
  ['Allocated overhead = Standard hours × Total overhead rate', 'غير المباشرة المحمّلة = الساعات المعيارية × المعدل الإجمالي', 'مدين عند إقفال التكاليف غير المباشرة.']]],
 ['الإنتاج التام والمباع', [
  ['Finished goods cost = Units completed × Standard cost per unit', 'كلفة الإنتاج التام = الوحدات التامة × الكلفة المعيارية للوحدة'],
  ['Cost of goods sold = Units sold × Standard cost per unit', 'كلفة البضاعة المباعة = الوحدات المباعة × الكلفة المعيارية للوحدة'],
  ['Equivalent units = Units completed + (Units in ending WIP × Completion %)', 'الوحدات المكافئة = الوحدات التامة + (وحدات تحت التشغيل آخر المدة × نسبة الإتمام)']]],
 ['إقفال الانحرافات', [
  ['Net variance = Total unfavorable variances − Total favorable variances', 'صافي الانحراف = مجموع غير الملائمة − مجموع الملائمة', 'اطرح الأصغر من الأكبر، وخذ إشارة الأكبر.'],
  ['COGS after closing = COGS before closing + Net unfavorable variance', 'كلفة المبيعات بعد الإقفال = كلفة المبيعات قبل الإقفال + صافي الانحراف غير الملائم', 'إذا كانت الانحرافات غير مهمة نسبياً. وإذا كان الصافي ملائماً فاطرحه.'],
  ['Share of an account = Variance × Account balance ÷ Total balances', 'حصة الحساب = الانحراف × رصيد الحساب ÷ مجموع الأرصدة', 'إذا كانت الانحرافات مهمة نسبياً، فنوزعها على التشغيل والتام والمباع.']]],
 ['الدخل بالكلية والمتغيرة', [
  ['Ending inventory = Beginning inventory + Units produced − Units sold', 'مخزون آخر المدة = مخزون أول المدة + الوحدات المنتجة − الوحدات المباعة'],
  ['Income difference = Fixed overhead in ending inventory − Fixed overhead in beginning inventory', 'فرق الدخل = الثابتة في مخزون آخر المدة − الثابتة في مخزون أول المدة'],
  ['Absorption income = Variable income + Income difference', 'الدخل بالكلية = الدخل بالمتغيرة + فرق الدخل']]]]
};

import React from 'react';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface FormData {
  [key: string]: string | boolean | File;
}

interface StudentFormFieldsProps {
  type: string;
  formData: FormData;
  handleInputChange: (field: string, value: string | boolean | File) => void;
}

export const StudentFormFields: React.FC<StudentFormFieldsProps> = ({
  type,
  formData,
  handleInputChange,
}) => {
  // Společné CSS třídy pro témata
  const commonThemeClasses = {
    headingPrimary: 'text-slate-900 dark:text-slate-100',
  };

  switch (type) {
    case 'text-summary-notes':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="summaryType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ shrnutí <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.summaryType as string || ''} onValueChange={(value) => handleInputChange('summaryType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ shrnutí potřebujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="study_notes">Studijní poznámky</SelectItem>
                <SelectItem value="lecture_summary">Shrnutí přednášky</SelectItem>
                <SelectItem value="book_chapter">Kapitola z knihy</SelectItem>
                <SelectItem value="research_paper">Vědecký článek</SelectItem>
                <SelectItem value="exam_prep">Příprava na zkoušku</SelectItem>
                <SelectItem value="quick_review">Rychlé opakování</SelectItem>
                <SelectItem value="key_concepts">Klíčové koncepty</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="sourceText" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zdrojový text <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="sourceText"
              placeholder="Vložte text, který chcete shrnout..."
              value={formData.sourceText as string || ''}
              onChange={(e) => handleInputChange('sourceText', e.target.value)}
              rows={6}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="subject" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Předmět/Oblast <span className="text-red-500">*</span>
            </Label>
            <Input
              id="subject"
              placeholder="Matematika, Biologie, Historie, Psychologie..."
              value={formData.subject as string || ''}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="academicLevel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Úroveň studia <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.academicLevel as string || ''} onValueChange={(value) => handleInputChange('academicLevel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vaše úroveň studia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high_school">Střední škola</SelectItem>
                <SelectItem value="bachelor">Bakalářské studium</SelectItem>
                <SelectItem value="master">Magisterské studium</SelectItem>
                <SelectItem value="doctoral">Doktorandské studium</SelectItem>
                <SelectItem value="professional">Profesní vzdělávání</SelectItem>
                <SelectItem value="self_study">Sebevzdělávání</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="studyPurpose" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Účel studia <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.studyPurpose as string || ''} onValueChange={(value) => handleInputChange('studyPurpose', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="K čemu budete shrnutí používat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="exam_preparation">Příprava na zkoušku</SelectItem>
                <SelectItem value="assignment">Vypracování úkolu</SelectItem>
                <SelectItem value="thesis_research">Výzkum pro práci</SelectItem>
                <SelectItem value="general_knowledge">Obecné poznání</SelectItem>
                <SelectItem value="quick_review">Rychlé opakování</SelectItem>
                <SelectItem value="presentation_prep">Příprava prezentace</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="detailLevel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Úroveň detailu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.detailLevel as string || ''} onValueChange={(value) => handleInputChange('detailLevel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak detailní má být shrnutí" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="brief">Stručné (klíčové body)</SelectItem>
                <SelectItem value="standard">Standardní</SelectItem>
                <SelectItem value="detailed">Detailní</SelectItem>
                <SelectItem value="comprehensive">Komplexní</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'essay-academic-paper':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="workType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ práce <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.workType as string || ''} onValueChange={(value) => handleInputChange('workType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ práce píšete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="essay">Esej</SelectItem>
                <SelectItem value="bachelor_thesis">Bakalářská práce</SelectItem>
                <SelectItem value="master_thesis">Diplomová práce</SelectItem>
                <SelectItem value="doctoral_thesis">Disertační práce</SelectItem>
                <SelectItem value="seminar_paper">Seminární práce</SelectItem>
                <SelectItem value="research_paper">Výzkumná práce</SelectItem>
                <SelectItem value="term_paper">Ročníková práce</SelectItem>
                <SelectItem value="case_study">Případová studie</SelectItem>
                <SelectItem value="reflection">Reflexe</SelectItem>
                <SelectItem value="analysis">Analýza</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="subject" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Předmět/Obor <span className="text-red-500">*</span>
            </Label>
            <Input
              id="subject"
              placeholder="Psychologie, Informatika, Ekonomie, Literatura..."
              value={formData.subject as string || ''}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="academicLevel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Úroveň studia <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.academicLevel as string || ''} onValueChange={(value) => handleInputChange('academicLevel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vaše úroveň studia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high_school">Střední škola</SelectItem>
                <SelectItem value="bachelor">Bakalářské studium</SelectItem>
                <SelectItem value="master">Magisterské studium</SelectItem>
                <SelectItem value="doctoral">Doktorandské studium</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma práce <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="topic"
              placeholder="Konkrétní téma vaší práce..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="requirements" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Požadavky <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="requirements"
              placeholder="Délka práce, formátování, citační styl, specifické požadavky..."
              value={formData.requirements as string || ''}
              onChange={(e) => handleInputChange('requirements', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="workPart" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Část práce <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.workPart as string || ''} onValueChange={(value) => handleInputChange('workPart', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jakou část práce chcete vytvořit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="outline">Osnova/struktura</SelectItem>
                <SelectItem value="introduction">Úvod</SelectItem>
                <SelectItem value="literature_review">Literární rešerše</SelectItem>
                <SelectItem value="methodology">Metodologie</SelectItem>
                <SelectItem value="analysis">Analýza</SelectItem>
                <SelectItem value="conclusion">Závěr</SelectItem>
                <SelectItem value="full_draft">Kompletní návrh</SelectItem>
                <SelectItem value="specific_chapter">Konkrétní kapitola</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="sources" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Zdroje a literatura
            </Label>
            <Textarea
              id="sources"
              placeholder="Klíčové zdroje, literaturu nebo výzkumy, které máte k dispozici..."
              value={formData.sources as string || ''}
              onChange={(e) => handleInputChange('sources', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
        </div>
      );

    case 'academic-presentation':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="presentationType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ prezentace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.presentationType as string || ''} onValueChange={(value) => handleInputChange('presentationType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ prezentace vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="seminar_presentation">Seminární prezentace</SelectItem>
                <SelectItem value="thesis_defense">Obhajoba práce</SelectItem>
                <SelectItem value="conference_presentation">Konferenční prezentace</SelectItem>
                <SelectItem value="research_presentation">Výzkumná prezentace</SelectItem>
                <SelectItem value="class_presentation">Prezentace ve třídě</SelectItem>
                <SelectItem value="poster_session">Poster session</SelectItem>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="lecture">Přednáška</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="subject" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Předmět/Obor <span className="text-red-500">*</span>
            </Label>
            <Input
              id="subject"
              placeholder="Biologie, Informatika, Sociologie, Marketing..."
              value={formData.subject as string || ''}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="topic" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Téma prezentace <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="topic"
              placeholder="Konkrétní téma vaší prezentace..."
              value={formData.topic as string || ''}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="duration" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Délka prezentace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.duration as string || ''} onValueChange={(value) => handleInputChange('duration', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jak dlouhá má být prezentace" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5_minutes">5 minut</SelectItem>
                <SelectItem value="10_minutes">10 minut</SelectItem>
                <SelectItem value="15_minutes">15 minut</SelectItem>
                <SelectItem value="20_minutes">20 minut</SelectItem>
                <SelectItem value="30_minutes">30 minut</SelectItem>
                <SelectItem value="45_minutes">45 minut</SelectItem>
                <SelectItem value="60_minutes">60 minut</SelectItem>
                <SelectItem value="longer">Delší než hodina</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="audience" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cílové publikum <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.audience as string || ''} onValueChange={(value) => handleInputChange('audience', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Komu prezentujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="classmates">Spolužáci</SelectItem>
                <SelectItem value="professors">Profesoři/vyučující</SelectItem>
                <SelectItem value="experts">Odborníci v oboru</SelectItem>
                <SelectItem value="mixed_academic">Smíšené akademické publikum</SelectItem>
                <SelectItem value="general_public">Laická veřejnost</SelectItem>
                <SelectItem value="industry_professionals">Odborníci z praxe</SelectItem>
                <SelectItem value="students">Studenti nižších ročníků</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="keyFindings" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Klíčové poznatky
            </Label>
            <Textarea
              id="keyFindings"
              placeholder="Hlavní poznatky, výsledky nebo argumenty, které chcete prezentovat..."
              value={formData.keyFindings as string || ''}
              onChange={(e) => handleInputChange('keyFindings', e.target.value)}
              rows={4}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="presentationStyle" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl prezentace <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.presentationStyle as string || ''} onValueChange={(value) => handleInputChange('presentationStyle', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký styl prezentace preferujete" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="formal_academic">Formální akademický</SelectItem>
                <SelectItem value="interactive">Interaktivní</SelectItem>
                <SelectItem value="storytelling">Storytelling</SelectItem>
                <SelectItem value="data_driven">Založený na datech</SelectItem>
                <SelectItem value="visual_heavy">Vizuálně zaměřený</SelectItem>
                <SelectItem value="discussion_based">Diskuzní</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case 'study-plan':
      return (
        <div className="space-y-6">
          <div>
            <Label htmlFor="planType" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Typ studijního plánu <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.planType as string || ''} onValueChange={(value) => handleInputChange('planType', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký typ plánu vytváříte" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="exam_preparation">Příprava na zkoušku</SelectItem>
                <SelectItem value="semester_plan">Plán na semestr</SelectItem>
                <SelectItem value="thesis_writing">Psaní závěrečné práce</SelectItem>
                <SelectItem value="course_completion">Dokončení kurzu</SelectItem>
                <SelectItem value="skill_development">Rozvoj dovedností</SelectItem>
                <SelectItem value="certification_prep">Příprava na certifikaci</SelectItem>
                <SelectItem value="language_learning">Výuka jazyka</SelectItem>
                <SelectItem value="research_project">Výzkumný projekt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="timeFrame" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Časový rámec <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.timeFrame as string || ''} onValueChange={(value) => handleInputChange('timeFrame', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Do kdy chcete dosáhnout cíle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1_week">1 týden</SelectItem>
                <SelectItem value="2_weeks">2 týdny</SelectItem>
                <SelectItem value="1_month">1 měsíc</SelectItem>
                <SelectItem value="2_months">2 měsíce</SelectItem>
                <SelectItem value="3_months">3 měsíce</SelectItem>
                <SelectItem value="semester">Semestr (6 měsíců)</SelectItem>
                <SelectItem value="academic_year">Akademický rok</SelectItem>
                <SelectItem value="longer">Delší než rok</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="subjects" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Předměty/Oblasti <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="subjects"
              placeholder="Matematika, Programování, Anglický jazyk, Historie..."
              value={formData.subjects as string || ''}
              onChange={(e) => handleInputChange('subjects', e.target.value)}
              rows={2}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="currentLevel" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Současná úroveň <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.currentLevel as string || ''} onValueChange={(value) => handleInputChange('currentLevel', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Vaše současná úroveň znalostí" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Začátečník</SelectItem>
                <SelectItem value="elementary">Základní úroveň</SelectItem>
                <SelectItem value="intermediate">Pokročilý</SelectItem>
                <SelectItem value="advanced">Velmi pokročilý</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
                <SelectItem value="mixed">Smíšená úroveň</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="goals" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Cíle studia <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="goals"
              placeholder="Konkrétní cíle, kterých chcete dosáhnout..."
              value={formData.goals as string || ''}
              onChange={(e) => handleInputChange('goals', e.target.value)}
              rows={3}
              className="mt-2 resize-none"
            />
          </div>
          <div>
            <Label htmlFor="availableTime" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Dostupný čas <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.availableTime as string || ''} onValueChange={(value) => handleInputChange('availableTime', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Kolik času můžete věnovat studiu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1_hour_day">1 hodina denně</SelectItem>
                <SelectItem value="2_hours_day">2 hodiny denně</SelectItem>
                <SelectItem value="3_hours_day">3 hodiny denně</SelectItem>
                <SelectItem value="4_hours_day">4+ hodin denně</SelectItem>
                <SelectItem value="weekends_only">Pouze víkendy</SelectItem>
                <SelectItem value="irregular">Nepravidelně</SelectItem>
                <SelectItem value="intensive">Intenzivní studium</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="studyStyle" className={`text-sm font-medium ${commonThemeClasses.headingPrimary}`}>
              Styl učení <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.studyStyle as string || ''} onValueChange={(value) => handleInputChange('studyStyle', value)}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Jaký způsob učení vám vyhovuje" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="visual">Vizuální (obrázky, diagramy)</SelectItem>
                <SelectItem value="auditory">Sluchový (nahrávky, diskuze)</SelectItem>
                <SelectItem value="kinesthetic">Praktický (cvičení, experimenty)</SelectItem>
                <SelectItem value="reading">Čtení a psaní</SelectItem>
                <SelectItem value="mixed">Kombinovaný přístup</SelectItem>
                <SelectItem value="structured">Strukturovaný plán</SelectItem>
                <SelectItem value="flexible">Flexibilní přístup</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return null;
  }
}; 
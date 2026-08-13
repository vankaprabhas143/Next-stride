(function (global) {
  const recommendationData = global.CareerRecommendationData || {
    branchProfiles: {},
    defaultBranch: 'computer science',
    defaultName: 'Student'
  };

  class CareerSkillRecommendationEngine {
    constructor(config = {}) {
      this.data = config.data || recommendationData;
    }

    sanitizeText(value) {
      return String(value || '').trim();
    }

    normalizeBranch(branch) {
      const value = this.sanitizeText(branch).toLowerCase();
      const normalized = value.replace(/\s+/g, ' ');
      const branchMap = {
        'computer science': 'computer science',
        'cse': 'computer science',
        'it': 'information technology',
        'information technology': 'information technology',
        'ece': 'electronics',
        'electronics and communication': 'electronics',
        'mech': 'mechanical',
        'mechanical engineering': 'mechanical',
        'civil engineering': 'civil',
        'civil': 'civil'
      };
      return branchMap[normalized] || normalized || this.data.defaultBranch;
    }

    normalizeYear(year) {
      const value = this.sanitizeText(year);
      const validYears = ['1st Year', '2nd Year', '3rd Year'];
      return validYears.includes(value) ? value : '1st Year';
    }

    parseKnownSubjects(value) {
      if (!value) return [];
      if (Array.isArray(value)) {
        return value.map((item) => this.sanitizeText(item)).filter(Boolean);
      }
      return String(value)
        .split(/[|,\n]/)
        .map((item) => this.sanitizeText(item))
        .filter(Boolean);
    }

    getBranchProfile(branch, year) {
      const normalizedBranch = this.normalizeBranch(branch);
      const safeYear = this.normalizeYear(year);
      const branchProfiles = this.data.branchProfiles || {};
      const profile = branchProfiles[normalizedBranch] || branchProfiles.default || branchProfiles['computer science'];
      return (profile && profile[safeYear]) || (profile && profile['1st Year']) || branchProfiles.default['1st Year'];
    }

    buildMissingTopics(knownSubjects, requiredTopics) {
      const knownSet = new Set(
        knownSubjects
          .map((subject) => this.sanitizeText(subject).toLowerCase())
          .filter(Boolean)
      );

      return requiredTopics.filter((topic) => {
        const normalizedTopic = this.sanitizeText(topic).toLowerCase();
        return !knownSet.has(normalizedTopic);
      });
    }

    generateRecommendations(input = {}) {
      const studentName = this.sanitizeText(input.name) || this.data.defaultName;
      const branch = this.normalizeBranch(input.branch);
      const year = this.normalizeYear(input.year);
      const knownSubjects = this.parseKnownSubjects(input.knownSubjects);
      const profile = this.getBranchProfile(branch, year);

      const missingTopics = this.buildMissingTopics(knownSubjects, profile.missingTopics || []);
      const industrySkills = (profile.industrySkills || []).filter((skill) => {
        const skillKey = this.sanitizeText(skill).toLowerCase();
        return !knownSubjects.some((known) => this.sanitizeText(known).toLowerCase() === skillKey);
      });

      const projectIdeas = (profile.projectIdeas || []).slice(0, 3);
      const warnings = [];

      if (!this.sanitizeText(input.name)) warnings.push('Student name was blank; using default name "Student".');
      if (!this.sanitizeText(input.branch)) warnings.push('Department was blank; defaulting to Computer Science.');
      if (!this.sanitizeText(input.knownSubjects)) warnings.push('Known subjects were blank; the engine used a foundational recommendation set.');

      return {
        studentName,
        branch,
        year,
        knownSubjects: knownSubjects.length ? knownSubjects : ['No explicit subjects entered'],
        missingTopics: missingTopics.length ? missingTopics : (profile.missingTopics || []).slice(0, 3),
        industrySkills: industrySkills.length ? industrySkills : (profile.industrySkills || []).slice(0, 4),
        projectIdeas,
        focusArea: profile.focus || 'Keep improving fundamentals and practical exposure.',
        summary: `${studentName} is in ${year} of ${branch}. Based on the current profile, the recommended focus is to close the most important skill gaps in ${profile.focus.toLowerCase()}`,
        warnings: warnings.length ? warnings : ['No critical input issues detected.']
      };
    }
  }

  global.CareerSkillRecommendationEngine = CareerSkillRecommendationEngine;
})(window);

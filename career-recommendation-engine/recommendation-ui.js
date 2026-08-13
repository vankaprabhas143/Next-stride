(function (global) {
  const engine = new global.CareerSkillRecommendationEngine();

  class CareerRecommendationUI {
    static collectFormData(formElement) {
      if (!formElement) {
        return {
          name: '',
          branch: '',
          year: '1st Year',
          knownSubjects: ''
        };
      }

      return {
        name: formElement.querySelector('[name="studentName"]')?.value || '',
        branch: formElement.querySelector('[name="branch"]')?.value || '',
        year: formElement.querySelector('[name="year"]')?.value || '1st Year',
        knownSubjects: formElement.querySelector('[name="knownSubjects"]')?.value || ''
      };
    }

    static buildList(items, className = 'list-disc pl-5') {
      if (!items || !items.length) return '<p class="text-sm text-slate-500">No items available.</p>';
      return `<ul class="${className}">` + items.map((item) => `<li>${item}</li>`).join('') + '</ul>';
    }

    static buildHTML(result) {
      return `
        <div class="space-y-5">
          <div class="rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
            <p class="text-xs font-bold uppercase tracking-wide text-indigo-700">Career Recommendation Summary</p>
            <h3 class="mt-2 text-xl font-bold text-slate-800">${result.studentName}</h3>
            <p class="mt-1 text-sm text-slate-600">${result.summary}</p>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <div class="rounded-2xl border border-slate-200 bg-white p-4">
              <h4 class="font-bold text-slate-800">Missing topics</h4>
              <div class="mt-3">${this.buildList(result.missingTopics)}</div>
            </div>

            <div class="rounded-2xl border border-slate-200 bg-white p-4">
              <h4 class="font-bold text-slate-800">In-demand industry skills</h4>
              <div class="mt-3">${this.buildList(result.industrySkills)}</div>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-4">
            <h4 class="font-bold text-slate-800">High-impact mini-project ideas</h4>
            <div class="mt-3">${this.buildList(result.projectIdeas)}</div>
          </div>

          <div class="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <h4 class="font-bold text-amber-900">Recommended focus area</h4>
            <p class="mt-2 text-sm text-amber-900">${result.focusArea}</p>
          </div>

          <div class="rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <h4 class="font-bold text-rose-900">Input checks</h4>
            <div class="mt-2">${this.buildList(result.warnings, 'list-disc pl-5 text-sm text-rose-900')}</div>
          </div>
        </div>
      `;
    }

    static renderFromForm(formElement, outputElement) {
      const input = this.collectFormData(formElement);
      const result = engine.generateRecommendations(input);

      if (outputElement) {
        outputElement.innerHTML = this.buildHTML(result);
      }

      return result;
    }
  }

  global.CareerRecommendationUI = CareerRecommendationUI;
})(window);

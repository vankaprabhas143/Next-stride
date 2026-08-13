/**
 * Career Recommendation UI Component
 * Displays recommendations in a modal/panel format
 * Completely isolated - does not modify existing code
 */

class RecommendationUI {
    constructor() {
        this.containerId = 'recommendation-modal';
        this.engine = new CareerRecommendationEngine();
    }

    /**
     * Create and inject the recommendation modal HTML
     * Safe to call multiple times - won't duplicate
     */
    initializeModal() {
        // Check if modal already exists
        if (document.getElementById(this.containerId)) {
            return;
        }

        const modalHTML = `
            <div id="recommendation-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                    <!-- Header -->
                    <div class="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 flex justify-between items-center">
                        <div>
                            <h2 class="text-2xl font-bold">Career & Skill Recommendations</h2>
                            <p class="text-green-100 text-sm mt-1" id="rec-student-info">Personalized for you</p>
                        </div>
                        <button onclick="recommendationUI.closeRecommendation()" class="text-white hover:bg-green-700 rounded-lg p-2 transition">
                            <i class="fa-solid fa-times text-xl"></i>
                        </button>
                    </div>

                    <!-- Content -->
                    <div class="p-6 space-y-6">
                        <!-- Missing Topics Section -->
                        <div class="border-l-4 border-orange-500 bg-orange-50 p-4 rounded-lg">
                            <h3 class="font-bold text-lg text-orange-900 flex items-center gap-2 mb-3">
                                <i class="fa-solid fa-exclamation-circle text-orange-600"></i>
                                Academic Topics You're Missing
                            </h3>
                            <div id="rec-missing-topics" class="space-y-2">
                                <p class="text-slate-600 text-sm">Loading...</p>
                            </div>
                        </div>

                        <!-- Industry Skills Section -->
                        <div class="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                            <h3 class="font-bold text-lg text-blue-900 flex items-center gap-2 mb-3">
                                <i class="fa-solid fa-chart-line text-blue-600"></i>
                                In-Demand Industry Skills to Learn
                            </h3>
                            <div id="rec-industry-skills" class="space-y-2">
                                <p class="text-slate-600 text-sm">Loading...</p>
                            </div>
                        </div>

                        <!-- Projects Section -->
                        <div class="border-l-4 border-green-500 bg-green-50 p-4 rounded-lg">
                            <h3 class="font-bold text-lg text-green-900 flex items-center gap-2 mb-3">
                                <i class="fa-solid fa-lightbulb text-green-600"></i>
                                High-Impact Mini-Projects for You
                            </h3>
                            <div id="rec-projects" class="space-y-2">
                                <p class="text-slate-600 text-sm">Loading...</p>
                            </div>
                        </div>

                        <!-- Action Plan Section -->
                        <div class="border-l-4 border-emerald-500 bg-emerald-50 p-4 rounded-lg">
                            <h3 class="font-bold text-lg text-emerald-900 flex items-center gap-2 mb-3">
                                <i class="fa-solid fa-road text-emerald-600"></i>
                                Your Personalized Learning Path
                            </h3>
                            <div id="rec-action-plan" class="space-y-2">
                                <p class="text-slate-600 text-sm">Loading...</p>
                            </div>
                        </div>

                        <!-- Known Subjects Section -->
                        <div class="border-l-4 border-slate-500 bg-slate-50 p-4 rounded-lg">
                            <h3 class="font-bold text-lg text-slate-900 flex items-center gap-2 mb-3">
                                <i class="fa-solid fa-check-circle text-green-600"></i>
                                Your Current Knowledge
                            </h3>
                            <div id="rec-known-subjects" class="flex flex-wrap gap-2">
                                <span class="text-slate-600 text-sm">Loading...</span>
                            </div>
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="bg-slate-100 p-4 flex justify-between items-center sticky bottom-0 border-t">
                        <p class="text-slate-600 text-xs">💡 Tip: Start with missing academic topics, then add 1-2 industry skills per month</p>
                        <button onclick="recommendationUI.closeRecommendation()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                            Got it!
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Inject modal at end of body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    /**
     * Display recommendations for a student
     */
    showRecommendations(studentData) {
        // Ensure modal exists
        this.initializeModal();

        // Generate recommendations
        const recommendations = this.engine.generateRecommendations(studentData);

        // Populate modal with data
        this.populateModal(recommendations);

        // Show modal
        document.getElementById(this.containerId).classList.remove('hidden');
    }

    /**
     * Populate modal with recommendation data
     */
    populateModal(data) {
        // Student info
        document.getElementById('rec-student-info').innerText = 
            `${data.studentName} • ${data.department} • ${data.academicYear}`;

        // Missing Topics
        const topicsHTML = data.recommendations.missingAcademicTopics.length > 0
            ? data.recommendations.missingAcademicTopics.map(topic => 
                `<div class="flex items-start gap-2">
                    <span class="text-orange-600 font-bold">•</span>
                    <span class="text-slate-700">${topic}</span>
                </div>`
              ).join('')
            : '<p class="text-green-600 font-semibold">✓ You\'re on track with all major topics!</p>';
        document.getElementById('rec-missing-topics').innerHTML = topicsHTML;

        // Industry Skills
        const skillsHTML = data.recommendations.inDemandSkills.length > 0
            ? data.recommendations.inDemandSkills.map(skill => 
                `<div class="bg-blue-100 text-blue-900 px-3 py-2 rounded-lg inline-block text-sm font-semibold">
                    ${skill}
                </div>`
              ).join('')
            : '<p class="text-slate-700">Skills recommendations will appear here</p>';
        document.getElementById('rec-industry-skills').innerHTML = skillsHTML;

        // Projects
        const projectsHTML = data.recommendations.miniProjects.length > 0
            ? data.recommendations.miniProjects.map((project, idx) => 
                `<div class="bg-white border border-green-200 p-3 rounded-lg">
                    <div class="font-semibold text-green-900">${idx + 1}. ${project}</div>
                </div>`
              ).join('')
            : '<p class="text-slate-700">Project recommendations will appear here</p>';
        document.getElementById('rec-projects').innerHTML = projectsHTML;

        // Action Plan
        const planHTML = data.recommendations.actionPlan.length > 0
            ? data.recommendations.actionPlan.map(plan => 
                `<div class="bg-white border border-emerald-200 p-3 rounded-lg">
                    <div class="font-semibold text-emerald-900">Month ${plan.month}: ${plan.skill}</div>
                    <div class="text-sm text-slate-600 mt-1">${plan.action}</div>
                </div>`
              ).join('')
            : '<p class="text-slate-700">Start with the missing topics and industry skills above, then follow your learning path</p>';
        document.getElementById('rec-action-plan').innerHTML = planHTML;

        // Known Subjects
        const knownHTML = data.knownSubjects.length > 0
            ? data.knownSubjects.map(subject => 
                `<span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                    ✓ ${subject}
                </span>`
              ).join('')
            : '<span class="text-slate-600 text-sm">No known subjects yet</span>';
        document.getElementById('rec-known-subjects').innerHTML = knownHTML;
    }

    /**
     * Close the recommendation modal
     */
    closeRecommendation() {
        const modal = document.getElementById(this.containerId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    /**
     * Toggle recommendation modal (open/close)
     */
    toggleRecommendation(studentData) {
        const modal = document.getElementById(this.containerId);
        
        if (modal && modal.classList.contains('hidden')) {
            this.showRecommendations(studentData);
        } else {
            this.closeRecommendation();
        }
    }
}

// Create global instance for easy access
let recommendationUI = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (typeof CareerRecommendationEngine !== 'undefined') {
        recommendationUI = new RecommendationUI();
    }
});

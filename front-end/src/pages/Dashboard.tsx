import { Card } from "../components/ui/Card";
import { Route, BookOpen, ArrowUpRight, Star, Clock, ChevronRight, BrainCircuit, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useNavigate } from "react-router-dom";
import { COURSES } from "../data/courses";
import { useState, useEffect } from "react";
import { apiGetRecommendations } from "../lib/api";

interface AIRecommendation {
  career: string;
  reason: string;
  courses: string[];
}

interface UserProfile {
  firstName: string;
  lastName: string;
}

export function Dashboard() {
  const navigate = useNavigate();
  const fallbackCourses = COURSES.slice(0, 4);

  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [aiLoading, setAiLoading] = useState(true);
  const [aiError, setAiError] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const res = await fetch("http://localhost:3000/students/profile", {
          headers: { Authorization: `bearer ${token}` },
        });
        const json = await res.json();
        if (json.data) setProfile(json.data);
      } catch {
        // silently fail
      }
    };
    fetchProfile();
  }, []);

  const fetchRecommendations = async () => {
    setAiLoading(true);
    setAiError("");
    try {
      const data = await apiGetRecommendations();
      const recs = data.recommendation;
      if (Array.isArray(recs)) {
        setRecommendations(recs);
      } else {
        setAiError("AI returned an unexpected format. Try again.");
      }
    } catch (err: any) {
      setAiError(err.message || "Could not load AI recommendations.");
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const firstName = profile?.firstName ?? "";
  const topCareer = recommendations[0]?.career ?? null;

  return (
    <div className="space-y-7 min-h-full">

      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold text-[#11233E] tracking-tight">
          Good morning{firstName ? `, ${firstName}` : ""} 👋
        </h1>
        <p className="text-gray-400 text-sm mt-1">Here's what's happening with your career today.</p>
      </div>

      {/* Top 3 Stats */}
      <div className="grid gap-4 md:grid-cols-3">

        {/* Career Path — dynamic */}
        <Card className="rounded-2xl border-none shadow-sm bg-white p-5 cursor-pointer" onClick={() => navigate("/dashboard/roadmap")}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Career Path</span>
            <div className="h-7 w-7 rounded-full bg-[#D4A34B]/15 flex items-center justify-center">
              <Route className="h-3.5 w-3.5 text-[#D4A34B]" />
            </div>
          </div>
          {aiLoading ? (
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          ) : (
            <>
              <div className="text-2xl font-bold text-[#11233E]">
                {topCareer ?? "Not set"}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {topCareer ? "AI top recommendation" : "Complete assessment to get a path"}
              </p>
            </>
          )}
        </Card>

        <Card className="rounded-2xl border-none shadow-sm bg-white p-5 cursor-pointer" onClick={() => navigate("/dashboard/courses")}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Modules Completed</span>
            <div className="h-7 w-7 rounded-full bg-[#D4A34B]/15 flex items-center justify-center">
              <BookOpen className="h-3.5 w-3.5 text-[#D4A34B]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#11233E]">4/12</div>
          <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#D4A34B] rounded-full" style={{ width: "33%" }} />
          </div>
          <p className="text-xs text-gray-400 mt-1.5">33% complete</p>
        </Card>

        <Card className="rounded-2xl border-none shadow-sm bg-white p-5 cursor-pointer" onClick={() => navigate("/dashboard/skills")}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Skill Score</span>
            <div className="h-7 w-7 rounded-full bg-[#D4A34B]/15 flex items-center justify-center">
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D4A34B]" />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#11233E]">780</div>
          <p className="text-xs text-green-500 mt-1 font-medium">↑ +20 from last week</p>
        </Card>
      </div>

      {/* AI Career Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-[#D4A34B]" />
            <div>
              <h2 className="text-lg font-bold text-[#11233E]">AI Career Recommendations</h2>
              <p className="text-xs text-gray-400 mt-0.5">Personalized paths based on your skills &amp; interests</p>
            </div>
          </div>
          {!aiLoading && (
            <button
              onClick={fetchRecommendations}
              className="flex items-center gap-1 text-xs font-semibold text-[#D4A34B]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
          )}
        </div>

        {/* Loading state */}
        {aiLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-3" />
                <div className="h-3 bg-gray-100 rounded w-full mb-2" />
                <div className="h-3 bg-gray-100 rounded w-4/5 mb-4" />
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-100 rounded-full w-16" />
                  <div className="h-6 bg-gray-100 rounded-full w-20" />
                  <div className="h-6 bg-gray-100 rounded-full w-14" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!aiLoading && aiError && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100 flex flex-col items-center text-center gap-3">
            <AlertCircle className="h-8 w-8 text-red-400" />
            <div>
              <p className="text-sm font-semibold text-[#11233E]">{aiError}</p>
              {aiError.includes("No skills found") && (
                <p className="text-xs text-gray-400 mt-1">
                  Complete the{" "}
                  <button
                    onClick={() => navigate("/assessment")}
                    className="text-[#D4A34B] font-semibold underline"
                  >
                    assessment
                  </button>{" "}
                  first so we can personalize your recommendations.
                </p>
              )}
            </div>
            <Button
              size="sm"
              onClick={fetchRecommendations}
              className="bg-[#11233E] text-white rounded-full px-5 text-xs"
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Recommendations */}
        {!aiLoading && !aiError && recommendations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-sm font-bold text-[#11233E] leading-snug">{rec.career}</h3>
                  <span className="text-[10px] font-semibold bg-[#D4A34B]/15 text-[#D4A34B] px-2 py-0.5 rounded-full ml-2 shrink-0">
                    #{i + 1}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{rec.reason}</p>
                {rec.courses && rec.courses.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Suggested Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {rec.courses.map((course, j) => (
                        <span
                          key={j}
                          className="text-[11px] font-medium bg-[#11233E]/5 text-[#11233E] px-2.5 py-1 rounded-full"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  onClick={() => navigate("/dashboard/courses")}
                  className="mt-auto flex items-center gap-1 text-xs font-semibold text-[#D4A34B] self-start"
                >
                  Browse Courses <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Browse Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#11233E]">Browse Courses</h2>
            <p className="text-xs text-gray-400 mt-0.5">Top-rated courses from our library</p>
          </div>
          <button
            onClick={() => navigate("/dashboard/courses")}
            className="flex items-center gap-1 text-xs font-semibold text-[#D4A34B]"
          >
            View All <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {fallbackCourses.map(course => (
            <div
              key={course.id}
              onClick={() => navigate(`/dashboard/courses/${course.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-50 cursor-pointer"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <span className="text-[10px] font-semibold text-[#D4A34B] bg-[#D4A34B]/10 px-2 py-0.5 rounded-full">
                  {course.category}
                </span>
                <h3 className="text-xs font-bold text-[#11233E] mt-2 leading-snug line-clamp-2">{course.title}</h3>
                <p className="text-[10px] text-gray-400 mt-1">by {course.instructor}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-0.5 text-yellow-500">
                    <Star className="h-3 w-3 fill-yellow-500" />
                    <span className="text-xs font-bold text-gray-600">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                    <Clock className="h-2.5 w-2.5" />
                    {course.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: Roadmap + Actions */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Current Roadmap */}
        <div className="col-span-4 space-y-4">
          <h3 className="text-base font-bold text-[#11233E]">Current Roadmap</h3>
          <div className="flex gap-1 h-6 rounded-full overflow-hidden bg-gray-100">
            <div className="flex-1 bg-[#D4A34B]" />
            <div className="flex-1 bg-[#D4A34B]" />
            <div className="flex-1 bg-[#D4A34B]" />
            <div className="flex-1 bg-gray-200" />
            <div className="flex-1 bg-gray-200" />
          </div>
          <div className="relative mt-6">
            <div className="absolute -top-3 left-14 w-5 h-5 bg-[#fcfaf5] border-t-2 border-l-2 border-[#D4A34B]/30 rotate-45 z-0" />
            <Card className="rounded-2xl border border-[#D4A34B]/20 bg-[#fcfaf5] p-5 relative z-10 w-3/4 shadow-sm">
              <p className="text-xs text-gray-400 font-medium mb-1">Next Step:</p>
              <h4 className="text-xl font-bold text-[#11233E] mb-4">React Framework</h4>
              <Button
                onClick={() => navigate("/dashboard/courses")}
                className="bg-[#D4A34B] text-[#11233E] font-bold rounded-full px-6 text-sm shadow-sm"
              >
                Continue
              </Button>
            </Card>
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="col-span-3 space-y-3">
          <h3 className="text-base font-bold text-[#11233E]">Recommended Actions</h3>
          <div className="space-y-3">
            {[
              { label: "Complete 'React Basics'", sub: "Due in 2 days", btn: "Start", path: "/dashboard/courses" },
              { label: "Book a Mentor", sub: "Unlock next level", btn: "Book", path: "/dashboard/mentors" },
              { label: "Take Skill Assessment", sub: "Update your score", btn: "Quiz", path: "/dashboard/skills" },
            ].map(a => (
              <div
                key={a.label}
                onClick={() => navigate(a.path)}
                className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-[#11233E]">{a.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.sub}</p>
                </div>
                <Button className="bg-[#D4A34B] text-[#11233E] font-bold rounded-full px-5 text-xs shadow-sm h-8">
                  {a.btn}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
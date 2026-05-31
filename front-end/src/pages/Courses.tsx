import { useState } from "react";
import { Search, Clock, Star, Lock } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { useNavigate } from "react-router-dom";
import { COURSES } from "../data/courses";

export function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const categories = ["All", "Development", "Design", "Business", "Backend"];

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Browse Courses</h2>
        <p className="text-muted-foreground">Expand your knowledge with top-rated courses from industry experts.</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search courses or instructors..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(category => (
            <Button 
              key={category} 
              variant={selectedCategory === category ? "primary" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map(course => {
          const isFree = COURSES.findIndex(c => c.id === course.id) < 3;
          return (
            <Card 
              key={course.id} 
              className="flex flex-col overflow-hidden shadow-sm transition-all duration-300 cursor-pointer"
              onClick={() => navigate(`/dashboard/courses/${course.id}`)}
            >
              <div className="aspect-video w-full overflow-hidden bg-muted relative">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className={`h-full w-full object-cover transition-all duration-300 ${!isFree ? "blur-[2px] brightness-[0.75]" : ""}`}
                />
                {!isFree && (
                  <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-white transition-all duration-300">
                    <div className="bg-white/10 backdrop-blur-md text-white p-2 rounded-full shadow-lg mb-2 border border-white/20 transform scale-100 hover:scale-110 transition-transform duration-300">
                      <Lock className="h-5 w-5 text-red-400 fill-red-400/10" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-red-500/25 text-red-100 backdrop-blur-md px-2.5 py-1 rounded-full border border-red-500/30 shadow-md flex items-center gap-1">
                      Premium
                    </span>
                  </div>
                )}
              </div>
              <CardHeader className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{course.category}</Badge>
                    {isFree ? (
                      <Badge variant="outline" className="bg-green-600 hover:bg-green-600 text-white border-transparent text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider">
                        Free
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-red-500/10 hover:bg-red-500/15 text-red-600 border-red-500/20 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider flex items-center gap-1">
                        <Lock className="h-2.5 w-2.5" /> Premium
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center text-xs font-medium text-yellow-600 bg-yellow-50 px-1.5 py-0.5 rounded">
                    <Star className="mr-1 h-3 w-3 fill-yellow-600" />
                    {course.rating}
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                <CardDescription className="text-sm mt-1">by {course.instructor}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0 flex-1">
                <div className="flex flex-wrap gap-1 mt-2">
                  {course.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0 border-muted-foreground/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-4 border-t flex justify-between items-center bg-muted/20">
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  {course.duration}
                </div>
                <Button size="sm" variant="ghost" className="p-0 h-auto font-medium">View Course</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}


import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PlusCircle, Pencil, Trash2, GripVertical } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCourse } from '@/hooks/useAcademyData';
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/components/ui/sonner"

const CourseDetail = () => {
  const { id } = useParams();

  const { course, isLoading, updateCourse, createModule, updateModule, deleteModule, createLesson, updateLesson, deleteLesson, refetch } = useCourse(id);

  if (!course && !isLoading) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Kurz nenalezen</h1>
          <p className="text-gray-600">Tento kurz neexistuje nebo byl smazán.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-12 w-1/2" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-64 w-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{course?.title}</CardTitle>
                <CardDescription>{course?.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <img src={course?.image_url} alt={course?.title} className="rounded-md aspect-video w-full" />
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge>{course?.level}</Badge>
                  <Badge>{course?.duration}</Badge>
                  <Badge>Lessons: {course?.lessons}</Badge>
                  <Badge>Rating: {course?.rating}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skills you will gain</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {course?.skills?.map((skill) => (
                    <Badge key={skill.id} variant="secondary">{skill.skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Modules</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {course?.modules?.map((module) => (
                    <AccordionItem key={module.id} value={module.id}>
                      <AccordionTrigger>{module.title}</AccordionTrigger>
                      <AccordionContent>
                        {module.lessons?.map((lesson) => (
                          <div key={lesson.id} className="py-2">
                            {lesson.title}
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Instructor</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium leading-none">{course?.instructor}</p>
                  <p className="text-sm text-muted-foreground">CTO at Acme Corp</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;

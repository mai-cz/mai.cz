
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { articles } from "@/data/articles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, CalendarIcon, Clock, Share2 } from "lucide-react";

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(articles.find(a => a.id === Number(id)));

  useEffect(() => {
    if (!article) {
      navigate("/academy");
    }
    window.scrollTo(0, 0);
  }, [article, navigate]);

  if (!article) return null;

  // Pomocná funkce pro získání image URL podle ID
  const getImageUrl = (index: number) => {
    const images = [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3"
    ];
    return images[index % images.length];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/academy")} 
            className="mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na akademii
          </Button>

          <article className="max-w-4xl mx-auto">
            {/* Header section */}
            <header className="mb-8">
              <div className="flex flex-wrap gap-3 mb-4 items-center">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  article.category === "Tutorial" 
                    ? "bg-agent-purple/10 text-agent-purple" 
                    : "bg-agent-blue/10 text-agent-blue"
                }`}>
                  {article.category === "Tutorial" ? "Návod" : "Článek"}
                </span>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  <span>{article.date}</span>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{article.readTime} min čtení</span>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{article.excerpt}</p>
            </header>
            
            {/* Featured Image */}
            <div className="w-full aspect-video rounded-xl overflow-hidden mb-10">
              <img 
                src={getImageUrl(article.id)} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content - Placeholder */}
            <div className="prose prose-lg max-w-none">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris. 
                Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. Donec et mollis dolor. 
                Praesent et diam eget libero egestas mattis sit amet vitae augue.
              </p>
              
              <h2>Klíčové body</h2>
              <ul>
                <li>První důležitý bod o tomto tématu</li>
                <li>Druhý zajímavý fakt, který stojí za povšimnutí</li>
                <li>Třetí pohled na problematiku</li>
              </ul>
              
              <p>
                Fusce nec urna ut tellus accumsan fermentum. Aliquam eleifend metus at magna pulvinar, 
                vel fringilla felis luctus. Vestibulum aliquam eros nec lorem porta, id tristique sapien pulvinar.
                Nullam non est et ipsum fringilla vestibulum.
              </p>
              
              <h2>Praktické využití</h2>
              <p>
                Nulla facilisi. Integer lacinia sollicitudin massa. Cras metus. Sed aliquet risus a tortor. 
                Integer id quam. Morbi mi. Quisque nisl felis, venenatis tristique, dignissim in, ultrices sit amet, augue. 
                Proin sodales libero eget ante.
              </p>
              
              <blockquote>
                "Umělá inteligence má potenciál změnit každý aspekt našeho života a práce, ale 
                nejdůležitější je porozumět jejím možnostem i omezením."
              </blockquote>
              
              <p>
                Aliquam erat volutpat. Nunc eleifend leo vitae magna. In id erat non orci commodo lobortis. 
                Proin neque massa, cursus ut, gravida ut, lobortis eget, lacus. Sed diam. Praesent fermentum tempor tellus. 
                Nullam tempus. Mauris ac felis vel velit tristique imperdiet.
              </p>
            </div>
            
            {/* Share buttons */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Sdílet:</span>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;

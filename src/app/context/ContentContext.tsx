import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import imgAlex from "figma:asset/62cb8cfe63a399300ff7c65f8d8202a18f5c5847.png";
import imgGradient from "figma:asset/610051ae63c9dfc88b6e6a1c1bf87b6891efd699.png";
import { projectId, publicAnonKey } from "/utils/supabase/info";

export interface ProjectData {
  id?: string;
  title: string;
  category: string;
  role?: string;
  description: string;
  image: string;
  gallery?: string[];
  video?: string;
  link?: string;
  type?: string;
  timeline?: string;
  caseStudyUrl?: string;
  caseStudyText?: string;
}

// Define the shape of our editable content
export interface HeroContent {
  name: string;
  role: string;
  location: string;
  year: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  avatarImage: string;
  heroImages: string[];
  heroBackgroundImage: string;
  primaryButtonText: string;
  primaryButtonLink?: string;
  secondaryButtonText: string;
  secondaryButtonLink?: string;
  caseStudyUrl?: string;
  caseStudyText?: string;
}

export interface AboutContent {
  taglineLine1: string;
  taglineLine2: string;
  descriptionParagraph1: string;
  descriptionParagraph2: string;
  skills: string[];
}

export interface FooterContent {
  copyrightName: string;
  socials: {
    platform: string;
    url: string;
  }[];
}

export interface ExpertiseItem {
  title: string;
  iconName: string;
  skills: string[];
}

export interface ExpertiseContent {
  title: string;
  subtitle: string;
  items: ExpertiseItem[];
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  expertise: ExpertiseContent;
  footer: FooterContent;
  projects: ProjectData[];
  otherProjects: ProjectData[];
}

interface ContentContextType {
  content: SiteContent;
  updateHero: (data: Partial<HeroContent>) => void;
  updateAbout: (data: Partial<AboutContent>) => void;
  updateExpertise: (data: Partial<ExpertiseContent>) => void;
  updateFooter: (data: Partial<FooterContent>) => void;
  updateProject: (
    id: string,
    data: Partial<ProjectData>,
  ) => void;
  addProject: (data: ProjectData) => void;
  deleteProject: (id: string) => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
  isLoading: boolean;
}

// Default initial state - Generic Template
const defaultContent: SiteContent = {
  hero: {
    name: "FRANCESCO GIOIA",
    role: "A STREET PHOTOGRAPHER",
    location: "BASED IN LONDON",
    year: "2021",
    titleLine1: "HELLO, I'M",
    titleLine2: "FRANCESCO GIOIA",
    subtitle:
      "Capturing the soul of urban life through the lens of a dreamer.",
    avatarImage: "",
    heroImages: [
      "https://images.unsplash.com/photo-1760411070126-152840cb58d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmYXNoaW9uJTIwcG9ydHJhaXQlMjBlZGd5fGVufDF8fHx8MTc2ODk2MzY3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1560257437-628e0fcabc94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHN0eWxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY4OTYzNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1657249771006-dd15ccc56864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMHBvcnRyYWl0JTIwZGFyayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3Njg5NjM2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    heroBackgroundImage: "",
    primaryButtonText: "View Work",
    primaryButtonLink: "#work",
    secondaryButtonText: "Contact Me",
    secondaryButtonLink: "#contact",
  },
  about: {
    taglineLine1: "",
    taglineLine2: "",
    descriptionParagraph1: "",
    descriptionParagraph2: "",
    skills: [],
  },
  expertise: {
    title: "Expertise & Toolkit",
    subtitle:
      "A comprehensive toolkit refined over years of practice.",
    items: [
      {
        title: "Product Design",
        iconName: "Layers",
        skills: [
          "Design Systems",
          "Prototyping",
          "Wireframing",
          "User Flows",
          "Information Architecture",
        ],
      },
      {
        title: "UX Research",
        iconName: "Search",
        skills: [
          "User Interviews",
          "Usability Testing",
          "Persona Development",
          "Journey Mapping",
          "A/B Testing",
        ],
      },
      {
        title: "UI Design",
        iconName: "Palette",
        skills: [
          "Visual Design",
          "Interaction Design",
          "Motion Design",
          "Typography",
          "Accessibility (WCAG)",
        ],
      },
      {
        title: "Tools & Tech",
        iconName: "Code",
        skills: [
          "Figma",
          "React",
          "Tailwind CSS",
          "Principle",
          "Notion",
          "Linear",
        ],
      },
    ],
  },
  footer: {
    copyrightName: "",
    socials: [],
  },
  projects: [],
  otherProjects: [],
};

const ContentContext = createContext<
  ContentContextType | undefined
>(undefined);

export function ContentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [content, setContent] =
    useState<SiteContent>(defaultContent);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(() => {
    // Check for admin flag in URL query parameters (e.g., ?admin=true)
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(
        window.location.search,
      );
      return params.get("admin") === "true";
    }
    return false;
  });

  // Fetch content from backend on mount
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-2e389619/content`,
          {
            headers: {
              Authorization: `Bearer ${publicAnonKey}`,
            },
          },
        );
        if (res.ok) {
          const data = await res.json();
          if (data.content) {
            // Merge defaults with fetched content to ensure new fields (like expertise) exist
            const mergedContent = {
              ...defaultContent,
              ...data.content,
              // Ensure deeply nested objects are also merged properly if needed,
              // but for now, top-level keys like 'expertise' will be covered by defaultContent if missing in data.content
              expertise:
                data.content.expertise ||
                defaultContent.expertise,
              hero: {
                ...defaultContent.hero,
                ...(data.content.hero || {}),
              },
              about: {
                ...defaultContent.about,
                ...(data.content.about || {}),
              },
              footer: {
                ...defaultContent.footer,
                ...(data.content.footer || {}),
              },
            };
            setContent(mergedContent);
          }
        }
      } catch (error) {
        console.error(
          "Failed to fetch content from Supabase:",
          error,
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchContent();
  }, []);

  const saveContent = async (newContent: SiteContent) => {
    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2e389619/content`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ content: newContent }),
        },
      );
    } catch (error) {
      console.error(
        "Failed to save content to Supabase:",
        error,
      );
    }
  };

  const toggleAdmin = () => setIsAdmin((prev) => !prev);

  const updateHero = (data: Partial<HeroContent>) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        hero: { ...prev.hero, ...data },
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const updateAbout = (data: Partial<AboutContent>) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        about: { ...prev.about, ...data },
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const updateExpertise = (data: Partial<ExpertiseContent>) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        expertise: { ...prev.expertise, ...data },
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const updateFooter = (data: Partial<FooterContent>) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        footer: { ...prev.footer, ...data },
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const updateProject = (
    id: string,
    data: Partial<ProjectData>,
  ) => {
    setContent((prev) => {
      let newProjects = [...prev.projects];
      let newOtherProjects = [...prev.otherProjects];

      // Check featured projects
      const featuredIndex = newProjects.findIndex(
        (p) => p.id === id,
      );
      if (featuredIndex !== -1) {
        newProjects[featuredIndex] = {
          ...newProjects[featuredIndex],
          ...data,
        };
      }

      // Check other projects
      const otherIndex = newOtherProjects.findIndex(
        (p) => p.id === id,
      );
      if (otherIndex !== -1) {
        newOtherProjects[otherIndex] = {
          ...newOtherProjects[otherIndex],
          ...data,
        };
      }

      const newContent = {
        ...prev,
        projects: newProjects,
        otherProjects: newOtherProjects,
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const addProject = (data: ProjectData) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        projects: [...prev.projects, data],
      };
      saveContent(newContent);
      return newContent;
    });
  };

  const deleteProject = (id: string) => {
    setContent((prev) => {
      const newContent = {
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
        otherProjects: prev.otherProjects.filter(
          (p) => p.id !== id,
        ),
      };
      saveContent(newContent);
      return newContent;
    });
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        updateHero,
        updateAbout,
        updateExpertise,
        updateFooter,
        updateProject,
        addProject,
        deleteProject,
        isAdmin,
        toggleAdmin,
        isLoading,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error(
      "useContent must be used within a ContentProvider",
    );
  }
  return context;
}
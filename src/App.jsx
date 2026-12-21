import React, { useState } from "react";
import styled from "styled-components";
import { projects } from "./data";
import Listing, { getPreviewMedia, isVideoSrc } from "./components/Listing";
import Tabs from "./components/Tabs";
import { breakpoints } from "./theme";

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1000px;
  margin: 0;
  padding: 40px 20px;

  @media (min-width: ${breakpoints.md}) {
    flex-direction: row;
    padding: 80px 40px;
    align-items: stretch;
  }
`;

const LeftColumn = styled.div`
  width: 100%;
  margin-bottom: 40px;

  @media (min-width: ${breakpoints.md}) {
    margin-bottom: 0;
    padding-right: 40px;
    max-width: 350px;
    flex-shrink: 0;
  }
`;

const HeaderSection = styled.div`
  @media (min-width: ${breakpoints.md}) {
    position: sticky;
    top: 80px;
  }
`;

const MainHeading = styled.h1`
  color: var(--color-accent);
  font-size: var(--font-size-main-heading);
  font-weight: normal;
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.2;
`;

const SubHeading = styled.h2`
  color: var(--color-text);
  font-size: var(--font-size-sub-heading);
  font-weight: normal;
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.2;
`;

const LinksContainer = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
`;

const NavLink = styled.a`
  color: var(--color-accent);
  font-size: var(--font-size-body);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Separator = styled.span`
  color: var(--color-text);
`;

const PreviewPanel = styled.div`
  display: none;

  @media (min-width: ${breakpoints.md}) {
    display: block;
    position: sticky;
    top: 205px;
    z-index: 1000000;
    margin-top: 28px;
    opacity: ${(props) => (props.$visible ? 1 : 0)};
    transform: translateY(${(props) => (props.$visible ? "0" : "6px")});
    transition: opacity 0.18s ease, transform 0.18s ease;
    pointer-events: none;
  }
`;

const PreviewFrame = styled.div`
  width: 100%;
  border: 1px solid var(--color-text);
  border-radius: 6px;
  overflow: hidden;
  background: rgba(10, 13, 20, 0.9);
  box-shadow: 0 0 18px rgba(255, 119, 0, 0.12);
`;

const PreviewMediaWrap = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #06080d;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const PreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const PreviewVideo = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const PreviewFallback = styled.div`
  width: 100%;
  height: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: radial-gradient(
      circle at 85% 15%,
      rgba(255, 119, 0, 0.18),
      transparent 65%
    ),
    #06080d;
`;

const PreviewFallbackLabel = styled.div`
  color: var(--color-accent);
  font-size: 0.7rem;
  opacity: 0.85;
`;

const PreviewFallbackTitle = styled.div`
  color: var(--color-accent);
  font-size: 0.95rem;
  line-height: 1.25;
`;

const PreviewFallbackDesc = styled.div`
  color: var(--color-text);
  font-size: 0.7rem;
  line-height: 1.35;
  opacity: 0.9;
`;

const PreviewCaption = styled.div`
  padding: 8px 10px;
  border-top: 1px solid rgba(255, 184, 77, 0.35);
  color: var(--color-accent);
  font-size: 0.75rem;
  line-height: 1.3;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const PreviewCaptionTitle = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
`;

const PreviewCaptionMeta = styled.span`
  color: var(--color-text);
  flex-shrink: 0;
`;

const ContentSection = styled.div`
  width: 100%;
  // @media (min-width: ${breakpoints.md}) {
  //   padding-top: 10px; /* align with header */
  // }
`;

const YearHeading = styled.h2`
  color: var(--color-accent);
  font-size: var(--font-size-year-heading);
  font-weight: normal;
  margin: 40px 0 20px 0;

  &:first-of-type {
    margin-top: 0;
  }
`;

function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [failedPreviewSrc, setFailedPreviewSrc] = useState(null);
  const allCategories = [
    "all",
    ...Array.from(new Set(projects.flatMap((p) => p.categories))),
  ];

  const previewSrc = getPreviewMedia(hoveredProject);
  const showMedia = previewSrc && previewSrc !== failedPreviewSrc;

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeTab));

  // Group by year
  const projectsByYear = filteredProjects.reduce((acc, project) => {
    if (!acc[project.year]) acc[project.year] = [];
    acc[project.year].push(project);
    return acc;
  }, {});

  // Sort years descending
  const sortedYears = Object.keys(projectsByYear).sort((a, b) => b - a);

  return (
    <AppContainer>
      <LeftColumn>
        <HeaderSection>
          <MainHeading>Dan Zaharia</MainHeading>
          <SubHeading>projects</SubHeading>
          <LinksContainer>
            <NavLink href="https://www.linkedin.com/in/danny-zaharia-900843215/" target="_blank" rel="noopener noreferrer">
              in
            </NavLink>
            <Separator>|</Separator>
            <NavLink href="https://github.com/dzaharia1" target="_blank" rel="noopener noreferrer">
              gh
            </NavLink>
            <Separator>|</Separator>
            <NavLink href="http://danzaharia.com" target="_blank" rel="noopener noreferrer">
              work
            </NavLink>
          </LinksContainer>
        </HeaderSection>
        <PreviewPanel $visible={Boolean(hoveredProject)} aria-hidden="true">
          {hoveredProject && (
            <PreviewFrame>
              <PreviewMediaWrap>
                {showMedia ? (
                  isVideoSrc(previewSrc) ? (
                    <PreviewVideo
                      key={previewSrc}
                      src={previewSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <PreviewImg
                      key={previewSrc}
                      src={previewSrc}
                      alt={`${hoveredProject.title} preview`}
                      onError={() => setFailedPreviewSrc(previewSrc)}
                    />
                  )
                ) : (
                  <PreviewFallback>
                    <PreviewFallbackLabel>
                      [{hoveredProject.categories.join(" | ")}]
                    </PreviewFallbackLabel>
                    <PreviewFallbackTitle>
                      {hoveredProject.title}
                    </PreviewFallbackTitle>
                    <PreviewFallbackDesc>
                      {hoveredProject.description}
                    </PreviewFallbackDesc>
                  </PreviewFallback>
                )}
              </PreviewMediaWrap>
              <PreviewCaption>
                <PreviewCaptionTitle>&gt; {hoveredProject.title}</PreviewCaptionTitle>
                <PreviewCaptionMeta>{hoveredProject.year}</PreviewCaptionMeta>
              </PreviewCaption>
            </PreviewFrame>
          )}
        </PreviewPanel>
      </LeftColumn>
      <ContentSection>
        <Tabs
          categories={allCategories}
          activeTab={activeTab}
          onTabClick={setActiveTab}
        />

        {sortedYears.map((year) => (
          <div key={year}>
            <YearHeading>{year}</YearHeading>
            {projectsByYear[year].map((project, idx) => (
              <Listing
                key={idx}
                project={project}
                isActive={hoveredProject?.title === project.title}
                onPreviewStart={(p) => setHoveredProject(p)}
                onPreviewEnd={() => setHoveredProject(null)}
              />
            ))}
          </div>
        ))}
      </ContentSection>
    </AppContainer>
  );
}

export default App;

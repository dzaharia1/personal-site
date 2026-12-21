import React, { useState } from "react";
import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import { breakpoints } from "../theme";

export const getPreviewMedia = (project) => {
  if (!project) return null;
  return project.previewImage || (project.images && project.images[0]) || null;
};

export const isVideoSrc = (src) =>
  typeof src === "string" && (src.endsWith(".mp4") || src.endsWith(".webm"));

const Title = styled.div`
  color: var(--color-accent);
  font-size: var(--font-size-title);
  margin-bottom: 0;
`;

const MobilePreviewFrame = styled.div`
  position: relative;
  z-index: 1000000;
  width: 100%;
  aspect-ratio: 4 / 3;
  margin-top: 12px;
  border: 1px solid var(--color-text);
  border-radius: 6px;
  overflow: hidden;
  background: #06080d;
  box-shadow: 0 0 12px rgba(255, 119, 0, 0.1);

  @media (min-width: ${breakpoints.md}) {
    display: none;
  }
`;

const MobilePreviewImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const MobilePreviewVideo = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const containerStyles = css`
  display: block;
  position: relative;
  margin-bottom: 44px;
  padding: 6px 10px 6px 12px;
  margin-left: -12px;
  border-left: 2px solid ${(props) => (props.$active ? "var(--color-accent)" : "transparent")};
  transition: border-color 0.15s ease, background-color 0.15s ease;
  background: ${(props) => (props.$active ? "rgba(255, 119, 0, 0.06)" : "transparent")};
  border-radius: 0 4px 4px 0;
  text-decoration: none;
  color: inherit;

  @media (min-width: ${breakpoints.md}) {
    margin-bottom: 20px;
  }

  &:hover,
  &:focus-visible {
    border-left-color: var(--color-accent);
    background: rgba(255, 119, 0, 0.06);
    outline: none;
  }
`;

const interactiveStyles = css`
  cursor: pointer;

  &:hover ${Title},
  &:focus-visible ${Title} {
    text-decoration: underline;
  }
`;

const ListingContainer = styled.div`
  ${containerStyles}
`;

const ListingLink = styled.a`
  ${containerStyles}
  ${interactiveStyles}
`;

const ListingRouterLink = styled(Link)`
  ${containerStyles}
  ${interactiveStyles}
`;

const Description = styled.div`
  color: var(--color-text);
  font-size: var(--font-size-description);
  line-height: 1.4;
`;

export default function Listing({ project, isActive, onPreviewStart, onPreviewEnd }) {
  const [imgFailed, setImgFailed] = useState(false);
  const previewSrc = getPreviewMedia(project);
  const showMobileMedia = previewSrc && !imgFailed;

  const sharedProps = {
    $active: isActive,
    onMouseEnter: () => onPreviewStart?.(project),
    onMouseLeave: () => onPreviewEnd?.(),
    onFocus: () => onPreviewStart?.(project),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        onPreviewEnd?.();
      }
    },
  };

  const content = (
    <>
      <Title>{project.title}</Title>
      <Description>{project.description}</Description>
      {showMobileMedia && (
        <MobilePreviewFrame>
          {isVideoSrc(previewSrc) ? (
            <MobilePreviewVideo
              src={previewSrc}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <MobilePreviewImg
              src={previewSrc}
              alt={`${project.title} preview`}
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          )}
        </MobilePreviewFrame>
      )}
    </>
  );

  if (project.slug) {
    return (
      <ListingRouterLink to={`/project/${project.slug}`} {...sharedProps}>
        {content}
      </ListingRouterLink>
    );
  }

  if (project.href) {
    return (
      <ListingLink href={project.href} target="_blank" rel="noreferrer" {...sharedProps}>
        {content}
      </ListingLink>
    );
  }

  return <ListingContainer {...sharedProps}>{content}</ListingContainer>;
}

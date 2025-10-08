// src/components/UI/CustomSelect.tsx
import { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { FaChevronDown } from "react-icons/fa";

const SelectContainer = styled.div`
  position: relative;
  width: 100%;
`;

const SelectHeader = styled.div<{ $isOpen: boolean }>`
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  padding: 12px 15px;
  border-radius: 8px;
  border: 1px solid
    ${({ theme, $isOpen }) =>
      $isOpen ? theme.colors.primary : theme.colors.surface};
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: border-color 0.2s;
`;

const SelectList = styled.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.surface};
  border-radius: 8px;
  list-style: none;
  padding: 5px 0;
  margin: 0;
  z-index: 10;
  max-height: 200px;
  overflow-y: auto;
`;

const ListItem = styled.li`
  padding: 12px 15px;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  &:hover {
    background-color: ${({ theme }) => theme.colors.surface};
  }
`;

const Icon = styled(FaChevronDown)<{ $isOpen: boolean }>`
  transition: transform 0.3s ease;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
`;

interface Option {
  value: string;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const CustomSelect = ({
  options,
  value,
  onChange,
  placeholder = "Select...",
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <SelectContainer ref={containerRef}>
      <SelectHeader $isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <Icon $isOpen={isOpen} />
      </SelectHeader>
      {isOpen && (
        <SelectList>
          {options.map((option) => (
            <ListItem
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </ListItem>
          ))}
        </SelectList>
      )}
    </SelectContainer>
  );
};

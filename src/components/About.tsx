import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Brain, Database } from 'lucide-react';
import { useAnalytics } from '../contexts/AnalyticsContext';

const About: React.FC = () => {
  const { trackEvent } = useAnalytics();
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  const codeSnippet = `# LangGraph Multi-Agent Pipeline
from langgraph.graph import StateGraph
from langchain_openai import ChatOpenAI

workflow = StateGraph(AgentState)
workflow.add_node('parser', parser_agent)
workflow.add_node('processor', processor_agent)
workflow.add_edge('parser', 'processor')
app = workflow.compile()`;

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let currentIndex = isTyping ? 0 : codeSnippet.length;

    const animate = () => {
      if (isTyping && currentIndex <= codeSnippet.length) {
        setDisplayText(codeSnippet.substring(0, currentIndex));
        currentIndex++;
        
        if (currentIndex > codeSnippet.length) {
          timeoutId = setTimeout(() => {
            setIsTyping(false);
          }, 1000);
        } else {
          timeoutId = setTimeout(animate, Math.random() * 50 + 50);
        }
      } else if (!isTyping && currentIndex >= 0) {
        setDisplayText(codeSnippet.substring(0, currentIndex));
        currentIndex--;
        
        if (currentIndex < 0) {
          timeoutId = setTimeout(() => {
            setIsTyping(true);
          }, 500);
        } else {
          timeoutId = setTimeout(animate, 30);
        }
      }
    };

    timeoutId = setTimeout(animate, 500);
    return () => clearTimeout(timeoutId);
  }, [isTyping]);

  const handleResumeClick = () => {
    trackEvent('Resume', 'Download', 'About Section');
  };

  return (
    <section id="about" className="section bg-white dark:bg-gray-900">
      <div className="container-custom">
        
        {/* HEADER */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4">
            <span className="gradient-text">About Me</span>
          </h2>

          {/* UPDATED INTRO PARAGRAPH */}
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            I began my career helping with day-to-day operations in our family business. Within a few months of
            working hands-on, I understood the workflow deeply and saw how much the business relied on manual
            spreadsheets, repeated data entry, and guesswork. That’s where my shift into data began.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT SIDE CODE SNIPPET */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="aspect-[4/5] bg-gray-900 text-white rounded-2xl p-6 shadow-xl font-mono overflow-hidden">
                <div className="text-green-400 mb-2"># LangGraph Multi-Agent Pipeline</div>
                <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                  <code>
                    {displayText}
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="inline-block w-2 h-4 bg-white ml-1"
                    />
                  </code>
                </pre>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-white dark:bg-gray-800 p-4 shadow-xl rounded-lg">
                <span className="block text-3xl font-bold gradient-text">4</span>
                <span className="text-gray-600 dark:text-gray-400 text-sm">Years of Experience</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              Combining Technology & Real-World Problem Solving
            </h3>

            {/* UPDATED STORY PARAGRAPH */}
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Once I understood the gaps, I started rebuilding the workflow using data. I automated reports,
              analysed sales patterns, built dashboards, and introduced structure where none existed.
              What began as helping in operations turned into a full data and operations role that improved 
              forecasting, pricing, and daily decision-making.
              <br /><br />
              That experience pushed me into analytics and later into machine learning and LLM development.
              Today, I lead AI/ML work, building LLM agents, RAG pipelines and production ML systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="rounded-full w-10 h-10 primary-gradient flex items-center justify-center mb-3">
                  <Database className="text-white" size={20} />
                </div>
                <h4 className="font-semibold mb-1">Data Analytics</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Reporting, dashboards, insights
                </p>
              </div>
              
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="rounded-full w-10 h-10 primary-gradient flex items-center justify-center mb-3">
                  <Brain className="text-white" size={20} />
                </div>
                <h4 className="font-semibold mb-1">Machine Learning</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ML models & LLM-based solutions
                </p>
              </div>
            </div>

            <a
              href="https://drive.google.com/file/d/1rdJ4fMyqOJ7ReySor_xk1WbCtUDCimK2/view?usp=sharing"
              className="inline-flex items-center px-5 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              onClick={handleResumeClick}
            >
              <Download size={18} className="mr-2" />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
